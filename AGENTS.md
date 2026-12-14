# JSL Carreiras - Projeto

Este é um servidor Node.js/Express para o site de recrutamento JSL Carreiras, com painel admin para upload de APK.

## Stack
- Node.js + Express
- Multer (upload de arquivos)
- Express Session (autenticação admin)
- HTML/CSS/JS vanilla (site público)
- Railway (deploy com volume persistente)

## Estrutura
```
server.js              # Servidor Express + rotas + upload
package.json
public/
  index.html           # Site público
  css/design.css       # Estilos (Tailwind-like custom)
  js/app.js            # Lógica do frontend (busca APK via API)
admin/
  login.html           # Login admin
  index.html           # Painel de upload de APK
uploads/               # APKs enviados (volume persistente)
data/
  apk.json             # Estado do APK atual
.env                   # Variáveis de ambiente (não versionar)
```

## Rotas principais
- `GET /` - Site público
- `GET /api/apk` - Retorna URL do APK atual (JSON)
- `GET /downloads/:filename` - Download do APK
- `GET /admin/login` - Página de login
- `POST /admin/login` - Autenticação
- `GET /admin` - Painel admin (protegido por sessão)
- `POST /admin/upload` - Upload de APK (protegido)
- `GET /admin/status` - Status do APK atual (protegido)
- `GET /health` - Healthcheck

## Variáveis de ambiente (.env)
- `PORT` - Porta do servidor (padrão 3000)
- `SESSION_SECRET` - Chave secreta para sessão
- `ADMIN_USER` - Usuário admin
- `ADMIN_PASS` - Senha admin
- `MAX_FILE_SIZE_MB` - Limite de upload em MB (padrão 200)

## Comandos
- `npm start` - Inicia o servidor
- `npm install` - Instala dependências

## Skill disponível
- `.agents/skills/clone-website/SKILL.md` - Skill para clonar websites com IA
- `.claude/commands/clone-website.md` - Comando `/clone-website <url>` para Claude Code
