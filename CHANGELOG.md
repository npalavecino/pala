# Changelog

All notable changes to nmpalavecinov.com are documented in this file.

## [0.5.0] — 2026-05-24

### Added — Images & Assets
- SVG favicon with NP initials on dark background
- Open Graph image (1200x630) for social sharing
- Profile avatar placeholder (SVG)
- Blog post cover images per topic (SRE, Leadership, Reliability)
- `robots.txt` for SEO crawlers

### Changed
- PostCover component now uses `<img>` for SVG support
- Layout metadata updated with SVG favicon and OG image
- Blog posts frontmatter updated to reference SVG covers

### Removed
- Next.js default SVGs (file, globe, next, vercel, window)
- Old favicon.ico

## [0.4.0] — 2026-05-24

### Added — Blog System
- Blog listing page at `/posts` with card layout
- Individual post page at `/posts/[slug]` with MDX rendering
- PostCover component with cover image or gradient fallback per tag
- Tag-specific gradients: SRE (violet), Leadership (emerald), Platform (blue), Strategy (amber)
- Cover image support in post frontmatter (`coverImage` field)
- `@tailwindcss/typography` plugin for prose styling
- Reading time display on post cards and pages
- "¿Te resultó útil?" CTA at the end of each post

## [0.3.0] — 2026-05-24

### Added — Pages & Content
- Home page with hero, beliefs, expertise, and recent posts sections
- Contact page at `/hablemos` with services and form
- ContactForm client component with validation
- Nav component with `#nmpalavecino` branding
- Footer component with LinkedIn, GitHub, RSS links
- 3 published blog posts:
  - "El futuro del SRE es la observabilidad de negocio"
  - "El liderazgo tecnológico es un juego de personas"
  - "La confiabilidad como ventaja competitiva"
- MDX blog engine (`src/lib/posts.ts`) with tag system
- Blog post template (`_template.mdx`)
- 12-week blog backlog (`BLOG_BACKLOG.md`)

### Changed
- Renamed `/contact` to `/hablemos` — cleaner branding
- Nav CTA changed from "work with me" to "hablemos"

## [0.2.0] — 2026-05-24

### Added — Testing & Security
- Jest unit test suite with 80% coverage threshold
  - Nav: 6 tests (logo, links, hrefs, HTML elements)
  - Footer: 8 tests (copyright, year, links, target, rel)
  - ContactForm: 13 tests (render, validation, service selection)
  - Posts lib: 14 tests (TAG_LABELS, getAllPosts, getPostBySlug, etc.)
- Playwright E2E tests with Chromium
  - Home page load, navigation links, hero name
- Jest config with `modulePathIgnorePatterns` for `.next/` directory
- Coverage collection scoped to `src/components/` and `src/lib/`

### Fixed
- `setupFilesAfterFramework` → `setupFilesAfterEnv` typo in jest.config.ts
- All ESLint errors: unused imports, `any` types, `require()` style
- Playwright config: Chromium only (removed Mobile Safari), standalone server for CI
- E2E test: `getByRole('heading')` instead of `getByText` to avoid strict mode violation
- Removed CodeQL (requires GitHub Advanced Security, not available on free plan)
- Added global permissions for GHCR access in workflow

## [0.1.0] — 2026-05-24

### Added — Infrastructure
- Next.js 14 project with TypeScript, Tailwind CSS, App Router
- `output: standalone` for optimized Docker builds
- Multi-stage Dockerfile (deps → builder → runner)
  - Alpine vulnerabilities patched with `apk upgrade`
  - Node-based healthcheck (no wget dependency)
- Docker Compose for production deployment
- `.dockerignore` to exclude unnecessary files from build
- 5-stage CI/CD pipeline (GitHub Actions):
  - Stage 1: Build (typecheck + lint + Next.js build)
  - Stage 2: Security (npm audit + Gitleaks)
  - Stage 3: Testing (Jest + Playwright)
  - Stage 4: Docker (build + Trivy scan + push to ghcr.io)
  - Stage 5: Deploy (SSH → pull → restart → health check → HTTP verify)
- Pipeline concurrency control (cancel previous runs)
- Build caching between stages
- Deploy script for manual VPS deployment (`scripts/deploy.sh`)

### Infrastructure Setup
- Hetzner Cloud CX22 VPS (Ubuntu 22.04)
- Docker Engine with `proxy` network
- Nginx Proxy Manager with Let's Encrypt SSL
- Cloudflare DNS (Proxied) for nmpalavecinov.com
- Cloudflare Access (Zero Trust) for admin services
- Tailscale mesh VPN for private SSH access

---

## Versioning

This project follows [Semantic Versioning](https://semver.org/):
- **MAJOR**: breaking changes to site structure or URLs
- **MINOR**: new features (pages, components, blog posts)
- **PATCH**: bug fixes, styling tweaks, content updates
