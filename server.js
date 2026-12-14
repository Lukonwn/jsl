const express = require('express');
const multer = require('multer');
const session = require('express-session');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Diretórios
const UPLOAD_DIR = path.join(__dirname, 'uploads');
const DATA_DIR = path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'apk.json');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

// Estado do APK atual (persistido em JSON para sobreviver a reinstarts)
let currentApk = { filename: null, originalName: null, url: null, version: null, updatedAt: null };
if (fs.existsSync(STATE_FILE)) {
  try { currentApk = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); } catch (e) {}
}
function saveState() { fs.writeFileSync(STATE_FILE, JSON.stringify(currentApk, null, 2)); }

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

app.get('/downloads/:filename', (req, res) => {
  const file = path.join(UPLOAD_DIR, req.params.filename);
  if (!fs.existsSync(file)) return res.status(404).send('Arquivo não encontrado.');
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.setHeader('Content-Disposition', `attachment; filename="${req.params.filename}"`);
  res.download(file, req.params.filename, (err) => {
    if (err) res.status(500).send('Erro ao baixar o arquivo.');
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

app.post('/admin/upload', requireAuth, upload.single('apk'), (req, res) => {
  if (!req.file) return res.status(400).send('Nenhum arquivo enviado.');
  currentApk = {
    filename: req.file.filename,
    originalName: req.file.originalname,
    url: `/downloads/${req.file.filename}`,
    version: req.body.version || null,
    updatedAt: new Date().toISOString(),
    size: req.file.size
  };
  saveState();
  res.redirect('/admin?uploaded=1');
});

app.get('/admin/status', requireAuth, (_req, res) => {
  res.json(currentApk);
});

// Healthcheck
app.get('/health', (_req, res) => res.send('ok'));

app.listen(PORT, () => {
  console.log(`JSL Carreiras rodando na porta ${PORT}`);
  console.log(`Painel admin: http://localhost:${PORT}/admin`);
});
