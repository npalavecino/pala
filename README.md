# nmpalavecinov.com

Personal site and blog of Nicolás Palavecino — IT Director, Engineering Leader, SRE.

## Stack

- **Next.js 14** — App Router + SSG
- **TypeScript** — strict mode
- **Tailwind CSS** — dark mode
- **MDX** — blog posts
- **Docker** — containerized deploy
- **GitHub Actions** — CI/CD automático
- **Hetzner VPS** — self-hosted

## Desarrollo local

```bash
npm install
npm run dev
# http://localhost:3000
```

## Deploy automático

Push a `main` → GitHub Actions → build imagen → ghcr.io → VPS → live

### Secrets requeridos en GitHub

| Secret | Descripción |
|---|---|
| `VPS_HOST` | IP Tailscale del VPS (100.x.x.x) |
| `VPS_USER` | Usuario SSH |
| `VPS_SSH_KEY` | Clave SSH privada |

### Setup en el VPS (primera vez)

```bash
mkdir -p ~/projects/nmpalavecino-site
cd ~/projects/nmpalavecino-site
# Copiar docker-compose.yml
# El primer deploy lo dispara GitHub Actions
```

## Autor

Nicolás Palavecino · [nmpalavecinov.com](https://nmpalavecinov.com) · [LinkedIn](https://linkedin.com/in/nmpalavecino)
