# nmpalavecinov.com

Sitio personal y blog de **Nicolás Palavecino**: liderazgo de ingeniería, SRE y plataformas.

Este repositorio contiene el sitio (Next.js), su imagen Docker, el pipeline de CI/CD y los archivos que el servidor usa para desplegarse solo. Este documento explica qué hay en el repo, cómo se conectan las piezas en producción y cómo operar el sitio.

| | |
|---|---|
| **Producción** | https://nmpalavecinov.com |
| **Imagen** | `ghcr.io/npalavecino/nmpalavecino-site` |
| **Historial** | [`CHANGELOG.md`](CHANGELOG.md) |
| **Seguridad** | [`docs/SECURITY_ASSESSMENT.md`](docs/SECURITY_ASSESSMENT.md) |
| **Operación del VPS** | [`deploy/vps/README.md`](deploy/vps/README.md) |

---

## Arquitectura

```mermaid
flowchart LR
    V([Visitante]) -->|HTTPS 443| CF

    subgraph CF[Cloudflare]
        direction TB
        DNS[DNS proxied] --> EDGE[CDN · WAF · TLS ≥ 1.2<br/>HSTS · Always Use HTTPS<br/>redirect www → raíz]
        ACC[Cloudflare Access<br/>servicios privados]
    end

    CF -->|HTTPS 443| FW

    subgraph HZ[Hetzner Cloud]
        FW[Cloud Firewall<br/>abiertos: 80 · 443<br/>cerrados: 22 · 81 · 3000]
        subgraph VPS[VPS Ubuntu 26.04 · Docker]
            NPM[Nginx Proxy Manager<br/>:80 · :443<br/>certificado Let's Encrypt]
            APP[nmpalavecino<br/>Next.js standalone :3000<br/>read-only · sin capabilities]
            TIMER[timer systemd<br/>usuario deploy]
        end
    end

    FW --> NPM
    NPM -->|red Docker proxy<br/>HTTP :3000| APP
    APP -->|HTTPS · API key| RESEND[(Resend<br/>email)]

    GH[GitHub Actions] -->|push imagen<br/>solo si pasa todo| GHCR[(ghcr.io)]
    TIMER -->|pull cada 60 s<br/>token solo lectura| GHCR
    TIMER -->|docker compose up| APP

    ADMIN([Administrador]) -->|Tailscale SSH| VPS
```

### Componentes y conexiones

| Conexión | Protocolo / puerto | Autenticación | Notas |
|---|---|---|---|
| Visitante → Cloudflare | HTTPS 443 (TLS 1.2+) | — | HTTP redirige a HTTPS; `www` redirige con 301 a la raíz |
| Cloudflare → VPS | HTTPS 443 | Certificado Let's Encrypt en NPM (modo SSL *Full*) | Todos los registros DNS pasan por el proxy de Cloudflare |
| Hetzner Cloud Firewall | — | — | Solo 80 y 443 desde internet. Opera fuera de la VM, así que Docker no lo puede saltar |
| Nginx Proxy Manager → app | HTTP 3000 | — | Red Docker interna `proxy`; el contenedor de la app no publica puertos |
| App → Resend | HTTPS 443 | `RESEND_API_KEY` | Solo para el formulario de `/hablemos` |
| GitHub Actions → ghcr.io | HTTPS | `GITHUB_TOKEN` del workflow | Publica la imagen solo tras pasar build, escaneos y tests |
| VPS → ghcr.io | HTTPS | Token *classic* con solo `read:packages`, usuario `deploy` | **GitHub nunca se conecta al servidor** |
| GitHub Actions → producción | HTTPS `/api/version` | — | Confirma que el VPS ya sirve la versión nueva |
| Administrador → VPS | SSH sobre Tailscale | Identidad de Tailscale | El puerto 22 no está expuesto a internet; OpenSSH sin root ni contraseñas |

### Servidor

| | |
|---|---|
| Proveedor | Hetzner Cloud (Unión Europea) |
| Recursos | 2 vCPU · 4 GB RAM · 75 GB disco |
| Sistema | Ubuntu 26.04 LTS, con `unattended-upgrades` y `fail2ban` |
| Contenedores | Docker 29 · Compose 5: `nginx-proxy-manager` y `nmpalavecino` |
| Sitio | `/opt/nmpalavecino-site` (compose + `.env`), desplegado por el usuario de sistema `deploy` |

---

## Cómo llega una visita al sitio

1. **Cloudflare** resuelve el DNS, termina TLS y aplica HSTS, la redirección de `www` y el WAF. Sirve desde su caché lo que puede, como imágenes y JS estático.
2. Lo que no está en caché va por **HTTPS al VPS**. El firewall de Hetzner solo deja pasar los puertos 80 y 443.
3. **Nginx Proxy Manager** recibe la petición y la reenvía por la red interna de Docker al contenedor `nmpalavecino`.
4. **Next.js** responde. Casi todo el sitio es estático (SSG): las páginas y los posts se generan al construir la imagen. Las únicas rutas dinámicas son `/api/contact` y `/api/version`.
5. Cada respuesta lleva los **encabezados de seguridad** definidos en `next.config.ts`: CSP, X-Frame-Options, nosniff, Referrer-Policy y Permissions-Policy.

## Cómo se despliega un cambio

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Desarrollador
    participant GH as GitHub Actions
    participant R as ghcr.io
    participant VPS as VPS (timer · usuario deploy)
    participant P as Producción

    Dev->>GH: push / merge a main
    GH->>GH: 1 Build · 2 Seguridad · 3 Tests
    GH->>GH: 4 Imagen Docker + Trivy + SBOM
    GH->>R: push sha-xxxxxxx y latest
    loop cada 60 s
        VPS->>R: ¿hay imagen nueva?
    end
    R-->>VPS: imagen nueva
    VPS->>P: recrea el contenedor
    alt queda healthy
        VPS->>VPS: limpia imágenes viejas
    else no queda healthy en 3 min
        VPS->>P: vuelve a la imagen anterior
    end
    GH->>P: 5 espera /api/version = sha-xxxxxxx
    GH->>P: 6 encabezados obligatorios + OWASP ZAP
```

Por qué es un deploy de tipo **pull**: si alguien comprometiera GitHub, no obtiene acceso al servidor, porque el repo no guarda ninguna credencial del VPS. Lo peor que podría hacer es publicar una imagen, y esa imagen igual tiene que pasar el health check del servidor.

Rollback, logs y operación del servidor: [`deploy/vps/README.md`](deploy/vps/README.md).

---

## Pipeline de CI/CD

Archivo: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

| Stage | Qué hace | Bloquea si… |
|---|---|---|
| **1 · Build** | Revisión de tipos, ESLint y build de Next.js (Node 24) | hay errores |
| **2 · Seguridad** (4 en paralelo) | `npm audit` y firmas del registry · Gitleaks en todo el historial · Semgrep (SAST) · Trivy config + zizmor (seguridad de workflows) | hay vulnerabilidades (producción ≥ moderate, resto ≥ high), secretos o hallazgos graves |
| **3 · Testing** | Jest (cobertura ≥ 80 %) · Playwright: páginas, encabezados de seguridad, violaciones de CSP, límites de la API | falla un test o baja la cobertura |
| **4 · Docker** | Build, escaneo Trivy de la imagen, SBOM CycloneDX, push de la misma imagen escaneada | hay CVEs HIGH/CRITICAL con parche |
| **5 · Deploy** | Espera a que producción reporte la versión nueva | no aparece en 10 min |
| **6 · DAST** | Encabezados obligatorios en producción + OWASP ZAP baseline (pasivo) | falta un encabezado de seguridad |

- **Pull requests y `develop`:** stages 1–3.
- **Push a `main`:** todos.
- **Cada lunes:** stages 1–3 y 6, para detectar CVEs nuevas en código que no cambió.

Todas las acciones están fijadas por SHA, cada job tiene solo los permisos que necesita y Dependabot propone actualizaciones semanales de npm, Actions y la imagen base.

---

## Estructura del repositorio

```
.
├── src/
│   ├── app/                         # Rutas (App Router)
│   │   ├── layout.tsx               # Layout raíz, metadata, RSS
│   │   ├── page.tsx                 # Inicio
│   │   ├── posts/page.tsx           # Listado del blog
│   │   ├── posts/[slug]/            # Post (canonical + JSON-LD) y su imagen social
│   │   ├── hablemos/page.tsx        # Servicios y formulario (/contact redirige aquí)
│   │   ├── api/contact/route.ts     # Envío del formulario vía Resend (validación, rate limit)
│   │   ├── api/version/route.ts     # Versión desplegada (la usa el pipeline)
│   │   ├── sitemap.ts · feed.xml/   # /sitemap.xml y /feed.xml (RSS)
│   │   ├── opengraph-image.tsx      # Imagen social del sitio (PNG)
│   │   └── _og/template.tsx         # Diseño compartido de imágenes sociales
│   ├── components/                  # Nav, Footer, SocialSidebar, PostCover, ContactForm
│   ├── content/posts/               # Posts en MDX (+ _template.mdx)
│   ├── lib/posts.ts                 # Motor del blog: lectura, orden, fechas en UTC
│   ├── lib/contact.ts               # Servicios y validación compartida cliente/servidor
│   └── __tests__/                   # Tests unitarios (Jest)
├── e2e/                             # Tests E2E (Playwright), incl. seguridad
├── public/                          # Imágenes, favicon, robots.txt
├── deploy/vps/                      # Script y unidades systemd del deploy pull + guía
├── docs/SECURITY_ASSESSMENT.md      # Informe de seguridad y pendientes
├── .github/workflows/deploy.yml     # Pipeline de 6 stages
├── .github/dependabot.yml           # Actualizaciones automáticas
├── Dockerfile                       # Multi-stage, Node 24 fijado por digest, sin npm en runtime
├── docker-compose.yml               # Servicio endurecido (copia en el VPS)
├── next.config.ts                   # Encabezados de seguridad, redirecciones
├── BLOG_BACKLOG.md                  # Plan editorial
└── CHANGELOG.md                     # Historial de versiones y commits
```

---

## Blog

Los posts son archivos MDX en `src/content/posts/`, con este frontmatter:

```yaml
title: "Título del post"
excerpt: "Resumen de una o dos líneas"
date: "2026-12-15"        # se muestra tal cual, sin desfase de zona horaria
tag: "sre"                # sre · leadership · platform · strategy
coverImage: ""            # opcional; si falta se usa un degradado por tag
published: false          # true para publicarlo
```

Para publicar uno:

```bash
cp src/content/posts/_template.mdx src/content/posts/mi-post.mdx
# escribir, y al terminar cambiar published: true
git switch -c post/mi-post && git add . && git commit -m "post: mi post"
git push -u origin post/mi-post   # abrir PR → merge → se despliega solo
```

Cada post publicado aparece automáticamente en `/posts`, `/sitemap.xml` y `/feed.xml`, con su propia imagen para redes sociales. Los borradores no generan páginas.

## Formulario de contacto

`/hablemos` envía a `/api/contact`, que manda el mensaje por correo con [Resend](https://resend.com). Para protegerse:
- valida los datos en el navegador y en el servidor;
- usa un campo trampa (honeypot) para filtrar bots;
- limita a 5 mensajes cada 10 minutos por IP;
- rechaza cuerpos de más de 16 KB o que no sean JSON.

| Variable | Descripción |
|---|---|
| `RESEND_API_KEY` | Clave de API de Resend |
| `CONTACT_TO_EMAIL` | Casilla donde llegan los mensajes |
| `CONTACT_FROM_EMAIL` | Remitente de un dominio verificado en Resend, ej. `Web <web@nmpalavecinov.com>` |

En local van en `.env.local` y en el VPS en `/opt/nmpalavecino-site/.env` (ver `.env.example`). Si faltan, el formulario muestra un error con el correo directo en vez de fingir que envió.

---

## Desarrollo local

Requisitos: **Node.js 24** y npm.

```bash
npm ci
npm run dev            # http://localhost:3000
```

| Script | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `npm run start` | Build y servidor de producción |
| `npm run lint` · `npm run type-check` | ESLint y TypeScript |
| `npm test` · `npm run test:ci` | Tests unitarios (con cobertura en CI) |
| `npm run test:e2e` | Tests E2E con Playwright |

Los tests corren en hora de Chile (`TZ=America/Santiago`, fijada en `jest.config.ts`), para detectar errores de fechas que en UTC pasarían desapercibidos.

---

## Seguridad

Resumen de las capas; el detalle, los hallazgos y los pendientes están en [`docs/SECURITY_ASSESSMENT.md`](docs/SECURITY_ASSESSMENT.md).

- **Borde:** Cloudflare con TLS 1.2+, HSTS de 12 meses con subdominios, HTTPS obligatorio y servicios privados detrás de Cloudflare Access.
- **Red:** firewall de Hetzner (solo 80/443). La administración entra únicamente por Tailscale.
- **Servidor:** OpenSSH sin root ni contraseñas. El deploy corre como un usuario sin acceso remoto y con sandbox de systemd.
- **Contenedor:** sistema de archivos de solo lectura, sin capabilities, `no-new-privileges`, límites de memoria, CPU y procesos. Imagen sin npm y con base fijada por digest.
- **Aplicación:** CSP y encabezados de seguridad, validación en el servidor y límites en la API.
- **Cadena de entrega:** acciones fijadas por SHA, permisos mínimos, escaneos bloqueantes, SBOM, Dependabot, y GitHub sin credenciales del servidor.

---

## Autor

**Nicolás Palavecino**
- Sitio: [nmpalavecinov.com](https://nmpalavecinov.com)
- LinkedIn: [linkedin.com/in/nmpalavecino](https://linkedin.com/in/nmpalavecino)
- GitHub: [github.com/npalavecino](https://github.com/npalavecino)

## Licencia

MIT
