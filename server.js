const express = require('express');
const multer = require('multer');
const session = require('express-session');
const path = require('path');
const fs = require('fs');

const app = express();
app.set('trust proxy', 1); // Railway termina o HTTPS no proxy; necessário para cookie secure
const PORT = process.env.PORT || 3000;

// Diretórios
const UPLOAD_DIR = path.join(__dirname, 'uploads');
const DATA_DIR = path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'apk.json');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

// Estado do APK atual: PostgreSQL (DATABASE_URL) ou JSON local como fallback em dev
const { Pool } = require('pg');
const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false })
  : null;
const EMPTY = { filename: null, originalName: null, url: null, version: null, updatedAt: null };
let currentApk = { ...EMPTY };

async function initState() {
  if (pool) {
    await pool.query(`CREATE TABLE IF NOT EXISTS apk_releases (
      id SERIAL PRIMARY KEY,
      filename TEXT NOT NULL,
      original_name TEXT,
      url TEXT NOT NULL,
      version TEXT,
      size BIGINT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
    const { rows } = await pool.query('SELECT * FROM apk_releases ORDER BY id DESC LIMIT 1');
    if (rows[0]) currentApk = rowToApk(rows[0]);
  } else if (fs.existsSync(STATE_FILE)) {
    try { currentApk = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); } catch (e) {}
  }
}
function rowToApk(r) {
  return { filename: r.filename, originalName: r.original_name, url: r.url, version: r.version,
    updatedAt: new Date(r.created_at).toISOString(), size: r.size == null ? null : Number(r.size) };
}
async function saveState() {
  if (pool) {
    await pool.query(
      'INSERT INTO apk_releases (filename, original_name, url, version, size) VALUES ($1,$2,$3,$4,$5)',
      [currentApk.filename, currentApk.originalName, currentApk.url, currentApk.version, currentApk.size]);
  } else {
    fs.writeFileSync(STATE_FILE, JSON.stringify(currentApk, null, 2));
  }
}

// Middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-troque-em-producao',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 * 24 }
}));

// ---- Auth helpers ----
function requireAuth(req, res, next) {
  if (req.session.isAdmin) return next();
  res.status(401).redirect('/admin/login?next=' + encodeURIComponent(req.originalUrl));
}

// ---- Rotas públicas ----
app.get('/api/apk', (_req, res) => {
  res.json(currentApk);
});

app.get('/downloads/:filename', async (req, res) => {
  const stored = path.basename(req.params.filename);
  const file = path.join(UPLOAD_DIR, stored);
  if (!fs.existsSync(file)) return res.status(404).send('Arquivo não encontrado.');
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  // Nome baixado = nome original enviado (ex.: "JSL Carreira.apk"); fallback: remove o prefixo de timestamp
  let downloadName = stored.replace(/^\d+_/, '');
  try {
    if (pool) {
      const { rows } = await pool.query('SELECT original_name FROM apk_releases WHERE filename = $1 ORDER BY id DESC LIMIT 1', [stored]);
      if (rows[0] && rows[0].original_name) downloadName = rows[0].original_name;
    } else if (currentApk.filename === stored && currentApk.originalName) {
      downloadName = currentApk.originalName;
    }
  } catch (e) { console.error(e); }
  res.download(file, downloadName, (err) => {
    if (err && !res.headersSent) res.status(500).send('Erro ao baixar o arquivo.');
  });
});

// ---- Admin ----
app.get('/admin/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'login.html'));
});

app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === process.env.ADMIN_USER && password === process.env.ADMIN_PASS) {
    req.session.isAdmin = true;
    const next = req.query.next || '/admin';
    res.redirect(next);
  } else {
    res.status(401).send('<h2>Credenciais inválidas</h2><a href="/admin/login">Tentar novamente</a>');
  }
});

app.get('/admin/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

app.get('/admin', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

// Upload de APK
const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (_req, file, cb) => {
    const safe = file.originalname.replace(/\s+/g, '_').toLowerCase().replace(/[^a-z0-9._-]/g, '');
    cb(null, `${Date.now()}_${safe}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE_MB || '200', 10) * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = file.originalname.toLowerCase().endsWith('.apk')
      || file.mimetype === 'application/vnd.android.package-archive';
    ok ? cb(null, true) : cb(new Error('Apenas arquivos .apk são permitidos.'));
  }
});

app.post('/admin/upload', requireAuth, upload.single('apk'), async (req, res) => {
  if (!req.file) return res.status(400).send('Nenhum arquivo enviado.');
  currentApk = {
    filename: req.file.filename,
    originalName: req.file.originalname,
    url: `/downloads/${req.file.filename}`,
    version: req.body.version || null,
    updatedAt: new Date().toISOString(),
    size: req.file.size
  };
  try { await saveState(); } catch (e) {
    console.error(e);
    return res.status(500).send('Erro ao salvar no banco.');
  }
  res.redirect('/admin?uploaded=1');
});

app.get('/admin/status', requireAuth, (_req, res) => {
  res.json(currentApk);
});

// Healthcheck
app.get('/health', (_req, res) => res.send('ok'));

initState().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JSL Carreiras rodando na porta ${PORT} (${pool ? 'PostgreSQL' : 'JSON local'})`);
  });
}).catch((e) => { console.error('Falha ao iniciar:', e); process.exit(1); });
