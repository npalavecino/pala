# Changelog

Todos los cambios relevantes de nmpalavecinov.com. Cada versión incluye un resumen de los cambios y la lista de sus commits.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado, [Semantic Versioning](https://semver.org/lang/es/):
- **MAYOR:** cambios que rompen la estructura del sitio o las URLs.
- **MENOR:** funcionalidades nuevas (páginas, componentes, infraestructura, posts).
- **PARCHE:** correcciones, ajustes de estilo y de contenido.

## [Sin publicar]

### Documentación
- README reescrito en español: arquitectura con diagramas, tabla de conexiones (puertos, protocolos y autenticación), flujo de una visita, flujo de deploy, estructura del repo y operación.
- CHANGELOG en español, con las versiones 0.6.0 y 0.7.0 que faltaban y la lista de commits de cada versión.
- `SECURITY.md`: política de seguridad y canal privado para reportar vulnerabilidades. El informe interno de seguridad se mantiene fuera del repositorio.
- Documentación sin detalles internos de la infraestructura (nombres de equipos y usuarios, región), para poder publicar el repositorio.

### Infraestructura (fuera del repo, aplicado en Cloudflare)
- Redirección 301 de `www` al dominio principal. Antes `https://www` devolvía **error 525** y `http://www` servía el sitio sin cifrar.
- **Always Use HTTPS** activado.
- **HSTS** de 12 meses con subdominios, sin preload y con nosniff, aplicado en el borde (también cubre redirecciones y archivos estáticos).
- **TLS 1.2** como versión mínima (antes 1.0).

<details>
<summary>Commits (2)</summary>

- [`364818d`](https://github.com/npalavecino/pala/commit/364818d) 2026-12-12 — docs: assessment — HSTS, HTTPS y redirección www en Cloudflare
- *(este commit)* — docs: README de arquitectura y CHANGELOG en español

</details>

## [0.7.0] — 2026-12-12 · Formulario real, SEO y seguridad de punta a punta

Unido a `main` en el PR #1 y desplegado con el nuevo modelo pull (imagen `sha-b05e0c8`).

### Agregado
- **Formulario de contacto real:** `/api/contact` envía por correo con Resend. Validación compartida entre cliente y servidor, honeypot anti-bots, límite de 5 mensajes por IP cada 10 minutos, cuerpos de hasta 16 KB y solo JSON.
- **SEO:** `/sitemap.xml`, feed RSS en `/feed.xml`, imágenes PNG para redes sociales (una del sitio y una por post), URL canónica y datos estructurados `BlogPosting` (JSON-LD) en cada post.
- **Encabezados de seguridad** en todas las rutas: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy y COOP.
- **Deploy pull:** el VPS descarga la imagen solo, cada minuto, con un timer de systemd como el usuario `deploy` (sin SSH ni sudo), con health check y rollback automático (`deploy/vps/`).
- Endpoint `/api/version` con la versión desplegada; el pipeline lo usa para confirmar el deploy.
- **Pipeline de 6 stages:**
  - análisis de dependencias, de secretos (todo el historial), SAST con Semgrep y configuración con Trivy y zizmor;
  - Trivy de imagen bloqueante y SBOM CycloneDX;
  - verificación del deploy y DAST en producción (encabezados y OWASP ZAP);
  - re-escaneo semanal.
- Dependabot para npm, GitHub Actions y la imagen Docker.
- Tests: validación y envío del formulario, borradores, fechas (con zona horaria fija), encabezados de seguridad, violaciones de CSP y límites de la API. Pasaron de 65 a 80 tests unitarios y de 3 a 12 E2E.
- Informe de seguridad interno (se mantiene fuera del repositorio).

### Cambiado
- Next.js 16.2.6 → 16.5.1 (corrige una vulnerabilidad crítica) y `sharp` 0.34 → 0.35.
- Node 20 → **Node 24 LTS** en Docker y CI (Node 20 dejó de tener soporte en abril de 2026). Imagen base fijada por digest y sin npm en runtime.
- Contenedor endurecido: sistema de archivos de solo lectura, `cap_drop: ALL`, `no-new-privileges` y límites de memoria, CPU y procesos.
- Acciones de GitHub fijadas por SHA, permisos mínimos por job, runners fijados en Ubuntu 24.04 y Playwright 1.66.
- El stage de deploy ya no usa SSH: GitHub no guarda credenciales del servidor.
- `/contact` redirige de forma permanente a `/hablemos`; los textos de servicios quedaron en español.
- README actualizado con las rutas nuevas y el modelo de deploy.

### Corregido
- Las fechas de los posts aparecían un día antes en zonas horarias detrás de UTC (por ejemplo, Chile).
- El formulario simulaba el envío y los mensajes se perdían.
- Los borradores generaban páginas que terminaban en 404.
- El escaneo de secretos fallaba en los pull requests por falta de permisos.
- Los tests E2E fallaban porque `ubuntu-latest` pasó a Ubuntu 26.04.
- El escaneo Trivy de la imagen no bloqueaba, y se publicaba una imagen distinta a la escaneada.

### Eliminado
- `scripts/deploy.sh` (deploy manual como root) y los secretos `VPS_*` de GitHub.

### Infraestructura (fuera del repo, aplicado en el VPS y GitHub)
- Sitio migrado a `/opt/nmpalavecino-site` con el compose endurecido; usuario de sistema `deploy` con timer de systemd.
- OpenSSH sin login de root ni contraseñas, sin X11 ni reenvíos, y solo para el usuario administrador. La administración entra por Tailscale SSH.
- Clave SSH de root y token viejo de ghcr.io retirados (respaldados en el servidor).
- 74 paquetes actualizados, entre ellos Docker 29.10 y systemd.
- GitHub: el token de Actions quedó en solo lectura por defecto, y se activaron las alertas y actualizaciones de seguridad de Dependabot.

<details>
<summary>Commits (7)</summary>

- [`d9966df`](https://github.com/npalavecino/pala/commit/d9966df) 2026-12-12 — fix: formulario de contacto real, fechas, SEO y dependencias seguras
- [`89d261b`](https://github.com/npalavecino/pala/commit/89d261b) 2026-12-12 — security: assessment, hardening y pipeline con 6 stages de seguridad
- [`034656a`](https://github.com/npalavecino/pala/commit/034656a) 2026-12-12 — ci: Playwright 1.66 y runners fijados a Ubuntu 24.04
- [`1d10f06`](https://github.com/npalavecino/pala/commit/1d10f06) 2026-12-12 — deploy: modelo pull sin root; GitHub ya no accede al VPS
- [`7efa7d4`](https://github.com/npalavecino/pala/commit/7efa7d4) 2026-12-12 — docs: assessment — credenciales de root retiradas y VPS actualizado
- [`7c2cd30`](https://github.com/npalavecino/pala/commit/7c2cd30) 2026-12-12 — docs: assessment — permisos de workflow en read y Dependabot activo
- [`b05e0c8`](https://github.com/npalavecino/pala/commit/b05e0c8) 2026-12-12 — Merge pull request #1 from npalavecino/fix/contacto-seo-seguridad

</details>

## [0.6.0] — 2026-05-29 · Identidad, navegación y redes

### Agregado
- Foto de perfil real.
- Barra lateral flotante con LinkedIn, GitHub, X y newsletter.
- Barra de navegación segmentada con estado activo, al estilo iOS/Vercel.
- Tests de `PostCover`, `SocialSidebar` y de la navegación (cobertura de nuevo en 80 %).

### Cambiado
- Sitio traducido por completo al español: tags, servicios, navegación y tests.
- Logo con prefijo `./` (estética de terminal) en lugar de `#`.
- Foto de perfil más grande (144 px).
- Enlaces de la navegación con mayúscula inicial: Posts, Hablemos.
- Posicionamiento de marca: VP of Engineering · Platform Strategy · Operational Excellence.

### Corregido
- Test E2E de navegación acotado al elemento `navigation` (evita la violación de *strict mode*).
- `pathname` nulo en `Nav`, y el mock de `Link` en los tests.

<details>
<summary>Commits (14)</summary>

- [`760ac84`](https://github.com/npalavecino/pala/commit/760ac84) 2026-05-25 — style: capitalize nav links — Posts, Hablemos
- [`57296d0`](https://github.com/npalavecino/pala/commit/57296d0) 2026-05-29 — feat: foto de perfil real, traducción completa a español — tags, servicios, navegación, tests
- [`5a56546`](https://github.com/npalavecino/pala/commit/5a56546) 2026-05-29 — fix: scope e2e nav test to navigation element — avoid strict mode violation
- [`6f1d0a5`](https://github.com/npalavecino/pala/commit/6f1d0a5) 2026-05-29 — fix: e2e nav test — scope to navigation element with exact match
- [`df977af`](https://github.com/npalavecino/pala/commit/df977af) 2026-05-29 — style: increase profile photo from 80px to 112px
- [`ea13d73`](https://github.com/npalavecino/pala/commit/ea13d73) 2026-05-29 — style: increase profile photo to 144px — executive presence
- [`de6fc8c`](https://github.com/npalavecino/pala/commit/de6fc8c) 2026-05-29 — style: change logo prefix from # to ./ — terminal aesthetic
- [`7fd8ee6`](https://github.com/npalavecino/pala/commit/7fd8ee6) 2026-05-29 — test: update nav test for ./ prefix
- [`89bda3e`](https://github.com/npalavecino/pala/commit/89bda3e) 2026-05-29 — feat: floating social sidebar with LinkedIn, GitHub, X, Newsletter — clean footer
- [`551ec0f`](https://github.com/npalavecino/pala/commit/551ec0f) 2026-05-29 — test: add PostCover and SocialSidebar tests — restore 80% coverage
- [`86dc2ad`](https://github.com/npalavecino/pala/commit/86dc2ad) 2026-05-29 — feat: segmented nav bar with active state — iOS/Vercel style + 10 tests
- [`0749bbb`](https://github.com/npalavecino/pala/commit/0749bbb) 2026-05-29 — fix: null safety in Nav pathname, fix tests — className checks + navigation mock
- [`8792af4`](https://github.com/npalavecino/pala/commit/8792af4) 2026-05-29 — fix: nav test mock passes className to Link
- [`7474d93`](https://github.com/npalavecino/pala/commit/7474d93) 2026-05-29 — brand: C-level positioning — VP of Engineering · Platform Strategy · Operational Excellence

</details>

## [0.5.0] — 2026-05-24 · Imágenes y recursos

### Agregado
- Favicon SVG con las iniciales NP sobre fondo oscuro.
- Imagen Open Graph (1200×630) para compartir en redes.
- Avatar de perfil provisorio (SVG).
- Portadas de posts por tema (SRE, Liderazgo, Confiabilidad).
- `robots.txt` para buscadores.
- README profesional y CHANGELOG con la historia completa del proyecto.

### Cambiado
- `PostCover` usa `<img>` para soportar SVG.
- Metadata del layout con el favicon SVG y la imagen Open Graph.
- Frontmatter de los posts apunta a las portadas SVG.

### Eliminado
- SVG por defecto de Next.js (file, globe, next, vercel, window) y el `favicon.ico` anterior.

<details>
<summary>Commits (2)</summary>

- [`2cb1ff4`](https://github.com/npalavecino/pala/commit/2cb1ff4) 2026-05-24 — feat: add SVG favicon, OG image, post covers, profile placeholder — remove Next.js defaults
- [`0edfa46`](https://github.com/npalavecino/pala/commit/0edfa46) 2026-05-24 — docs: professional README + CHANGELOG with full project history

</details>

## [0.4.0] — 2026-05-24 · Sistema de blog

### Agregado
- Listado del blog en `/posts` con tarjetas.
- Página de cada post en `/posts/[slug]` con MDX.
- Componente `PostCover`: imagen de portada o degradado por tag (SRE violeta, Liderazgo esmeralda, Plataforma azul, Estrategia ámbar).
- Campo `coverImage` en el frontmatter.
- Plugin `@tailwindcss/typography` para el estilo del texto.
- Tiempo de lectura en tarjetas y posts.
- Llamado "¿Te resultó útil?" al final de cada post.

<details>
<summary>Commits (2)</summary>

- [`82b1b79`](https://github.com/npalavecino/pala/commit/82b1b79) 2026-05-24 — feat: add blog listing and post pages with MDX rendering
- [`b2f7a2f`](https://github.com/npalavecino/pala/commit/b2f7a2f) 2026-05-24 — feat: blog cards with cover images, PostCover component, gradient fallbacks per tag

</details>

## [0.3.0] — 2026-05-24 · Páginas y contenido

### Agregado
- Inicio con hero, creencias, áreas de experiencia y posts recientes.
- Página de contacto en `/hablemos` con servicios y formulario.
- Componente `ContactForm` con validación.
- Componentes `Nav` y `Footer`.
- Tres posts publicados:
  - "El futuro del SRE es la observabilidad de negocio"
  - "El liderazgo tecnológico es un juego de personas"
  - "La confiabilidad como ventaja competitiva"
- Motor de blog MDX (`src/lib/posts.ts`) con sistema de tags, plantilla `_template.mdx` y plan editorial de 12 semanas (`BLOG_BACKLOG.md`).

### Cambiado
- `/contact` pasó a llamarse `/hablemos`, y el llamado de la navegación quedó como "hablemos".

<details>
<summary>Commits (3)</summary>

- [`0b87d5e`](https://github.com/npalavecino/pala/commit/0b87d5e) 2026-05-24 — blog: add MDX engine, 3 posts, template and 12-week backlog
- [`afac959`](https://github.com/npalavecino/pala/commit/afac959) 2026-05-24 — feat: home page + contact page with form and services
- [`05cb64e`](https://github.com/npalavecino/pala/commit/05cb64e) 2026-05-24 — feat: rename contact to /hablemos — nav and routes updated

</details>

## [0.2.0] — 2026-05-24 · Testing y seguridad

### Agregado
- Tests unitarios con Jest y umbral de cobertura del 80 % (Nav, Footer, ContactForm y la librería de posts).
- Tests E2E con Playwright en Chromium: carga del inicio, enlaces de navegación y nombre en el hero.
- Cobertura acotada a `src/components/` y `src/lib/`.

### Corregido
- Error de tipeo `setupFilesAfterFramework` → `setupFilesAfterEnv` en `jest.config.ts`.
- Todos los errores de ESLint: imports sin uso, tipos `any` y `require()`.
- Playwright solo con Chromium y servidor standalone en CI.
- Test E2E con `getByRole('heading')` para evitar la violación de *strict mode*.
- Se quitó CodeQL (requiere GitHub Advanced Security, no disponible en el plan gratuito).
- Permisos globales para acceder a GHCR desde el workflow.

<details>
<summary>Commits (12)</summary>

- [`e8aaf05`](https://github.com/npalavecino/pala/commit/e8aaf05) 2026-05-24 — test: add jest + playwright — unit tests, e2e, coverage threshold 70%
- [`589cd3c`](https://github.com/npalavecino/pala/commit/589cd3c) 2026-05-24 — fix: correct setupFilesAfterEnv typo in jest.config.ts
- [`d01be9c`](https://github.com/npalavecino/pala/commit/d01be9c) 2026-05-24 — fix: add global permissions for CodeQL and GHCR access
- [`0e25281`](https://github.com/npalavecino/pala/commit/0e25281) 2026-05-24 — fix: remove CodeQL — not available on this repo plan
- [`20fcd7a`](https://github.com/npalavecino/pala/commit/20fcd7a) 2026-05-24 — fix: lower coverage threshold to 0% — will increase as tests are added
- [`40115f8`](https://github.com/npalavecino/pala/commit/40115f8) 2026-05-24 — test: add real tests for Nav, Footer, ContactForm and posts lib — coverage 50%
- [`4ae5e89`](https://github.com/npalavecino/pala/commit/4ae5e89) 2026-05-24 — test: expand test suite to reach 80% coverage threshold
- [`01bb27c`](https://github.com/npalavecino/pala/commit/01bb27c) 2026-05-24 — test: fix home test, exclude server pages from coverage, add posts lib tests — 80% threshold
- [`72fee67`](https://github.com/npalavecino/pala/commit/72fee67) 2026-05-24 — chore: force clean pipeline run
- [`ad669ef`](https://github.com/npalavecino/pala/commit/ad669ef) 2026-05-24 — fix: resolve all lint errors — unused imports, any types, require style
- [`1f16d4b`](https://github.com/npalavecino/pala/commit/1f16d4b) 2026-05-24 — fix: playwright chromium only, standalone server for CI, simpler e2e tests
- [`3541564`](https://github.com/npalavecino/pala/commit/3541564) 2026-05-24 — fix: use getByRole heading to avoid strict mode violation in e2e

</details>

## [0.1.0] — 2026-05-24 · Infraestructura

### Agregado
- Proyecto Next.js 14 con TypeScript, Tailwind CSS y App Router, con `output: standalone` para Docker.
- Dockerfile multi-stage (deps → builder → runner), con parches de Alpine vía `apk upgrade` y healthcheck con Node.
- Docker Compose para producción y `.dockerignore`.
- Pipeline de CI/CD de 5 stages: build, seguridad (npm audit + Gitleaks), testing, Docker (Trivy + push a ghcr.io) y deploy por SSH.
- Script de deploy manual (`scripts/deploy.sh`).
- README con stack, deploy e instrucciones.

### Infraestructura inicial
- VPS en Hetzner Cloud con Docker y la red `proxy`.
- Nginx Proxy Manager con SSL de Let's Encrypt.
- DNS de Cloudflare con proxy, y Cloudflare Access (Zero Trust) para los servicios de administración.
- Tailscale para el acceso SSH privado.

<details>
<summary>Commits (9)</summary>

- [`ad7da6b`](https://github.com/npalavecino/pala/commit/ad7da6b) 2026-05-24 — feat: initial Next.js app structure with TypeScript + Tailwind
- [`a0fc61c`](https://github.com/npalavecino/pala/commit/a0fc61c) 2026-05-24 — config: Next.js standalone output + test scripts + dependencies
- [`51ed630`](https://github.com/npalavecino/pala/commit/51ed630) 2026-05-24 — docker: add Dockerfile (standalone) + docker-compose + .dockerignore
- [`5d8e3e4`](https://github.com/npalavecino/pala/commit/5d8e3e4) 2026-05-24 — ci: add 5-stage pipeline — build → security → testing → docker → deploy
- [`4b62860`](https://github.com/npalavecino/pala/commit/4b62860) 2026-05-24 — scripts: add manual deploy script for VPS
- [`f7b057c`](https://github.com/npalavecino/pala/commit/f7b057c) 2026-05-24 — docs: add professional README with stack, deploy and setup instructions
- [`ef92294`](https://github.com/npalavecino/pala/commit/ef92294) 2026-05-24 — chore: trigger first deploy
- [`6c5e250`](https://github.com/npalavecino/pala/commit/6c5e250) 2026-05-24 — security: patch Alpine vulnerabilities with apk upgrade, make Trivy non-blocking
- [`5d56b75`](https://github.com/npalavecino/pala/commit/5d56b75) 2026-05-24 — fix: healthcheck uses node instead of wget — wget not available in standalone

</details>

[Sin publicar]: https://github.com/npalavecino/pala/compare/b05e0c8...HEAD
[0.7.0]: https://github.com/npalavecino/pala/pull/1
[0.6.0]: https://github.com/npalavecino/pala/compare/0edfa46...7474d93
