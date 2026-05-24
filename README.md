# nmpalavecinov.com

Personal website and blog of **Nicolás Palavecino** — IT Director, Engineering Leader, SRE.

Building reliable platforms, high-performing teams, and the future of technology leadership.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 · App Router · SSG |
| Language | TypeScript · strict mode |
| Styling | Tailwind CSS · dark mode ready |
| Blog | MDX · gray-matter · reading-time |
| Testing | Jest (80% coverage) · Playwright E2E |
| CI/CD | GitHub Actions · 5-stage pipeline |
| Container | Docker · multi-stage build · standalone output |
| Registry | GitHub Container Registry (ghcr.io) |
| Hosting | Hetzner Cloud VPS · Docker Compose |
| Proxy | Nginx Proxy Manager · Let's Encrypt SSL |
| DNS/CDN | Cloudflare · Proxied |
| Security | Cloudflare Access · Tailscale · UFW |

## Architecture

```
Internet → Cloudflare (DNS + CDN + SSL)
         → Hetzner VPS
         → Nginx Proxy Manager
         → Docker container (Next.js standalone)
```

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, beliefs, expertise, recent posts |
| `/posts` | Blog listing — cards with cover images and tags |
| `/posts/[slug]` | Article — MDX rendered with typography |
| `/hablemos` | Contact — services + form with validation |

## Blog System

Posts are written in MDX and stored in `src/content/posts/`. Each post has:

- **Frontmatter**: title, excerpt, date, tag, coverImage, readingTime
- **Tags**: `sre` · `leadership` · `platform` · `strategy`
- **Cover images**: custom image or gradient fallback by tag
- **Reading time**: auto-calculated from content

### Publishing a new post

```bash
# 1. Copy the template
cp src/content/posts/_template.mdx src/content/posts/my-new-post.mdx

# 2. Edit the post
# Set published: true when ready

# 3. Push — pipeline deploys automatically
git add src/content/posts/my-new-post.mdx
git commit -m "post: my new post title"
git push origin main
```

## CI/CD Pipeline

5-stage pipeline triggered on every push to `main`:

```
Stage 1 — Build      TypeScript check · ESLint · Next.js build
Stage 2 — Security   npm audit · Gitleaks (secret scanning)
Stage 3 — Testing    Jest unit tests (80% threshold) · Playwright E2E
Stage 4 — Docker     Build image · Trivy scan · Push to ghcr.io
Stage 5 — Deploy     SSH to VPS · Pull image · Restart · Health check · HTTP verify
```

Pull requests run stages 1–3 only. Docker build and deploy only on `main`.

## Development

### Prerequisites

- Node.js 20+
- npm 10+

### Local development

```bash
npm install
npm run dev
# http://localhost:3000
```

### Available scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run type-check   # TypeScript check
npm run test         # Jest unit tests
npm run test:ci      # Jest with coverage
npm run test:e2e     # Playwright E2E tests
```

## Deployment

### Automated (recommended)

Push to `main` triggers the full CI/CD pipeline. The site is live in ~10 minutes.

### Manual deploy from VPS

```bash
cd ~/projects/nmpalavecino-site
bash scripts/deploy.sh
```

### GitHub Secrets required

| Secret | Description |
|---|---|
| `VPS_HOST` | Public IP of the Hetzner VPS |
| `VPS_USER` | SSH user (root) |
| `VPS_SSH_KEY` | SSH private key content |

`GITHUB_TOKEN` is provided automatically by GitHub Actions.

### VPS setup (first time)

```bash
mkdir -p ~/projects/nmpalavecino-site
cd ~/projects/nmpalavecino-site
# Copy docker-compose.yml to the server
# First push to main triggers the deploy
```

## Infrastructure

### VPS (Hetzner Cloud CX22)

```
OS:        Ubuntu 22.04 LTS
CPU:       2 vCPU
RAM:       4 GB
Disk:      40 GB NVMe
```

### Services running

```
nginx-proxy-manager   → reverse proxy + SSL (Let's Encrypt)
nmpalavecino          → this site (Next.js)
```

### Network security

```
Cloudflare            → DNS, CDN, DDoS protection, SSL termination
Cloudflare Access     → Zero Trust auth for admin services
Tailscale             → Private mesh VPN for SSH access
UFW                   → Firewall (80, 443 only)
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home page
│   ├── posts/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx     # Individual post
│   ├── hablemos/page.tsx       # Contact page
│   └── contact/page.tsx        # Contact (redirect)
├── components/
│   ├── Nav.tsx                 # Navigation
│   ├── Footer.tsx              # Footer
│   ├── ContactForm.tsx         # Contact form with validation
│   └── PostCover.tsx           # Post cover image/gradient
├── content/posts/              # MDX blog posts
│   ├── _template.mdx           # Post template
│   └── *.mdx                   # Published posts
└── lib/
    └── posts.ts                # Blog engine (read, parse, sort)
```

## Author

**Nicolás Palavecino**
- Website: [nmpalavecinov.com](https://nmpalavecinov.com)
- LinkedIn: [linkedin.com/in/nmpalavecino](https://linkedin.com/in/nmpalavecino)
- GitHub: [github.com/npalavecino](https://github.com/npalavecino)

## License

MIT
