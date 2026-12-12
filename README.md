# nmpalavecinov.com

Personal website and blog of **Nicolás Palavecino** — IT Director, Engineering Leader, SRE.

Building reliable platforms, high-performing teams, and the future of technology leadership.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 · App Router · SSG |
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
| `/hablemos` | Contact — services + form that emails via Resend (`/contact` redirects here) |
| `/feed.xml` | RSS feed of published posts |
| `/sitemap.xml` | Sitemap generated from published posts |
| `opengraph-image` | PNG social preview images (site + one per post), generated at build time |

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

6-stage pipeline with security gates. Full detail and rationale: [`docs/SECURITY_ASSESSMENT.md`](docs/SECURITY_ASSESSMENT.md).

```
Stage 1 — Build      TypeScript check · ESLint · Next.js build
Stage 2 — Security   (parallel)
           · Deps     npm audit (prod ≥ moderate, all ≥ high) · npm audit signatures
           · Secrets  Gitleaks over full git history
           · SAST     Semgrep (JS/TS/React/Next.js/Node/secrets)
           · Config   Trivy config (Dockerfile) · zizmor (GitHub Actions security)
Stage 3 — Testing    Jest (80% threshold) · Playwright E2E incl. security headers & CSP
Stage 4 — Docker     Build · Trivy image scan (blocking) · CycloneDX SBOM · push scanned image
Stage 5 — Deploy     SSH (host key verified) · pull immutable sha tag · health check
Stage 6 — DAST       Required security headers in prod · OWASP ZAP baseline (passive)
```

- Pull requests and `develop`: stages 1–3.
- Push to `main`: all stages.
- Every Monday (schedule): stages 1–3 + 6, to catch new CVEs in unchanged code.
- All actions are pinned by commit SHA; Dependabot (`.github/dependabot.yml`) keeps them, npm and the Docker base image up to date.

## Development

### Prerequisites

- Node.js 24 (LTS)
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

### Contact form

The `/hablemos` form posts to `/api/contact`, which sends the message by email through [Resend](https://resend.com).
It validates input on client and server, drops bots via a honeypot field and limits each IP to 5 messages per 10 minutes.

Set these variables (see `.env.example`). Locally use `.env.local`; on the VPS put them in a `.env` file next to `docker-compose.yml`:

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives the messages |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `Web <web@nmpalavecinov.com>` |

Without them the form shows an error pointing to the direct email instead of pretending to send.

### GitHub Secrets required

| Secret | Description |
|---|---|
| `VPS_HOST` | Public IP of the Hetzner VPS |
| `VPS_USER` | SSH user — a non-root `deploy` user in the `docker` group |
| `VPS_SSH_KEY` | SSH private key content |
| `VPS_SSH_FINGERPRINT` | SHA256 fingerprint of the VPS host key (prevents MITM): `ssh-keyscan -t ed25519 <host> \| ssh-keygen -lf - \| awk '{print $2}'` |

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
│   ├── opengraph-image.tsx     # Site social preview (PNG)
│   ├── sitemap.ts              # /sitemap.xml
│   ├── feed.xml/route.ts       # /feed.xml (RSS)
│   ├── _og/template.tsx        # Shared social image design
│   ├── api/contact/route.ts    # Sends contact form email via Resend
│   ├── posts/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/
│   │       ├── page.tsx        # Individual post (canonical + JSON-LD)
│   │       └── opengraph-image.tsx  # Per-post social preview (PNG)
│   └── hablemos/page.tsx       # Contact page (/contact redirects here)
├── components/
│   ├── Nav.tsx                 # Navigation
│   ├── Footer.tsx              # Footer
│   ├── ContactForm.tsx         # Contact form with validation
│   └── PostCover.tsx           # Post cover image/gradient
├── content/posts/              # MDX blog posts
│   ├── _template.mdx           # Post template
│   └── *.mdx                   # Published posts
└── lib/
    ├── posts.ts                # Blog engine (read, parse, sort, dates)
    └── contact.ts              # Contact services + shared validation
```

## Author

**Nicolás Palavecino**
- Website: [nmpalavecinov.com](https://nmpalavecinov.com)
- LinkedIn: [linkedin.com/in/nmpalavecino](https://linkedin.com/in/nmpalavecino)
- GitHub: [github.com/npalavecino](https://github.com/npalavecino)

## License

MIT
