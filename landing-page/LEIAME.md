# Site AtlasOps AI — Landing Page

Documentacao do site institucional, como funciona, como implantar e como acessar as mensagens recebidas.

---

## Estrutura

```
landing-page/
├── index.html            → Pagina principal
├── css/style.css         → Estilos (tema escuro, responsivo)
├── js/script.js          → Interatividade e envio do formulario
├── backend/
│   ├── package.json      → Dependencias Node.js
│   ├── server.js         → API e servidor de arquivos estaticos
│   └── data/             → Banco SQLite com as mensagens (criado automaticamente)
├── Dockerfile            → Containerizacao
└── .dockerignore
```

## Como funciona

O `server.js` faz duas coisas:

1. **Serve os arquivos estaticos** (HTML, CSS, JS) na porta 3001
2. **API REST** para o formulario de contato

### Endpoints

| Metodo | Rota | Descricao |
|---|---|---|
| POST | `/api/contact` | Recebe formulario de contato |
| GET | `/api/messages` | Lista todas as mensagens recebidas |

### POST /api/contact

**Body:**
```json
{
  "name": "Joao Silva",
  "email": "joao@email.com",
  "company": "Empresa X",
  "whatsapp": "11999999999",
  "message": "Quero automatizar o atendimento da minha empresa"
}
```

**Resposta sucesso:**
```json
{ "success": true, "id": 1 }
```

---

## Como rodar localmente (sem Docker)

```bash
cd landing-page/backend
npm install
npm start
```

Abrir `http://localhost:3001` no navegador.

## Como rodar com Docker

```bash
cd landing-page
docker build -t atlasops-site .
docker run -d -p 3001:3001 -v atlasops-data:/app/backend/data atlasops-site
```

Abrir `http://localhost:3001` no navegador.

---

## Onde as mensagens ficam armazenadas

Todas as mensagens enviadas pelo formulario sao salvas em:

```
landing-page/backend/data/messages.db
```

Banco SQLite, tabela `messages` com os campos:
`id, name, email, company, whatsapp, message, created_at`

### Como visualizar as mensagens

1. **Via navegador:** acessar `http://seudominio.com/api/messages`
2. **Via terminal (dentro do container):**
   ```bash
   docker exec -it atlasops-site sh
   cd backend/data
   sqlite3 messages.db "SELECT * FROM messages ORDER BY created_at DESC;"
   ```

---

## Deploy em producao

### Opcao 1 — VPS com Docker Compose

Criar `docker-compose.yml` na VPS:

```yaml
version: '3'
services:
  site:
    image: atlasops-site
    build: .
    ports:
      - "3001:3001"
    volumes:
      - site-data:/app/backend/data
    restart: always

volumes:
  site-data:
```

### Opcao 2 — Reverse Proxy com Nginx

```nginx
server {
    server_name atlasops.ai www.atlasops.ai;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Proximos passos (recomendados)

- [ ] Configurar dominio e SSL (Let's Encrypt)
- [ ] Conectar webhook do formulario ao Activepieces para notificar no WhatsApp
- [ ] Criar painel administrativo simples para visualizar mensagens
- [ ] Adicionar analytics (Plausible, Fathom ou Matomo)
