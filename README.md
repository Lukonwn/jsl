# JSL Carreiras

Site de vagas de logística com **painel admin para upload de APK**. Pronto para repositório GitHub e deploy na [Railway](https://railway.app).

## Estrutura

```
jsl-carreiras/
├── server.js              # Express + sessão + upload (multer)
├── package.json
├── railway.toml           # Config da Railway (volume persistente)
├── .env.example           # Copie para .env local
├── .gitignore
├── public/                # Site público
│   ├── index.html
│   ├── css/style.css
│   ├── js/app.js          # Busca a URL do APK e atualiza os botões
│   └── assets/            # Coloque aqui as imagens (hero, pessoas, vídeo)
├── admin/                 # Páginas do painel (servidas pelo servidor)
│   ├── login.html
│   └── index.html
├── uploads/               # APKs enviados (não comitar)
└── data/                  # Estado do APK (não comitar)
```

## Como rodar localmente

```bash
# 1. Instale dependências
npm install

# 2. Configure variáveis de ambiente
cp .env.example .env
# Edite .env com ADMIN_USER e ADMIN_PASS

# 3. Rode
npm start
# http://localhost:3000
# Painel: http://localhost:3000/admin
```

## Deploy na Railway

1. Crie um repositório no GitHub e envie este projeto.
2. Na Railway, crie um projeto conectando esse repositório.
3. Adicione uma **Persistent Volume** chamada `jsl-uploads` montada em `/app/uploads` (já configurado no `railway.toml`).
4. Defina as variáveis de ambiente no painel da Railway:
   - `PORT` (ex: 3000)
   - `SESSION_SECRET` (qualquer string longa aleatória)
   - `ADMIN_USER` (seu usuário admin)
   - `ADMIN_PASS` (sua senha admin)
   - `NODE_ENV=production`
5. Faça o deploy. O Railway sobe o `npm start` automaticamente.

Acesse:
- Site público: `https://seu-dominio.railway.app`
- Painel admin: `https://seu-dominio.railway.app/admin`

## Como atualizar o APK

1. Acesse `/admin` e faça login com as credenciais do `.env`.
2. Envie o arquivo `.apk` (máx. 200 MB).
3. O link "Baixar e instalar o app" em todo o site público é atualizado automaticamente.

## Imagens

Substitua os placeholders em `public/assets/` pelas suas imagens reais:
- `hero-frota-BBs6Cg43.jpg`
- `pessoa-1-C250netW.jpg`
- `pessoa-2-ptsfkGo0.jpg`
- `pessoa-3-B2Y2B09B.jpg`
- Vídeo opcional para a seção de instalação.

## Segurança

- O painel é protegido por sessão (`express-session`).
- O upload aceita apenas arquivos `.apk` e limitado a 200 MB (ajustável via `MAX_FILE_SIZE_MB`).
- Nunca comite o arquivo `.env`.
