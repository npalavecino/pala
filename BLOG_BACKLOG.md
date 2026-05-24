# Backlog de posts — nmpalavecinov.com

12 semanas · 4 temas · 1 post por semana

## Semana 1–3: SRE + Reliability

| # | Título | Slug | Estado |
|---|---|---|---|
| 1 | El futuro del SRE es la observabilidad de negocio | `el-futuro-del-sre-es-la-observabilidad-de-negocio` | ✅ Publicado |
| 2 | La confiabilidad como ventaja competitiva | `la-confiabilidad-como-ventaja-competitiva` | ✅ Publicado |
| 3 | Cómo definir SLOs que el negocio entienda | `como-definir-slos-que-el-negocio-entienda` | 📝 Draft |

## Semana 4–6: Engineering Leadership

| # | Título | Slug | Estado |
|---|---|---|---|
| 4 | El liderazgo tecnológico es un juego de personas | `el-liderazgo-tecnologico-es-un-juego-de-personas` | ✅ Publicado |
| 5 | Cómo contratar ingenieros cuando sos IT Director | `como-contratar-ingenieros-cuando-sos-it-director` | 📝 Draft |
| 6 | Por qué los mejores ingenieros renuncian (y cómo evitarlo) | `por-que-los-mejores-ingenieros-renuncian` | 💡 Idea |

## Semana 7–9: Platform & DevOps

| # | Título | Slug | Estado |
|---|---|---|---|
| 7 | Por qué tu equipo necesita una plataforma interna | `por-que-tu-equipo-necesita-una-plataforma-interna` | 💡 Idea |
| 8 | Docker en producción: lo que nadie te cuenta | `docker-en-produccion-lo-que-nadie-te-cuenta` | 💡 Idea |
| 9 | GitHub Actions como disciplina de ingeniería | `github-actions-como-disciplina-de-ingenieria` | 💡 Idea |

## Semana 10–12: Tech Strategy & Business

| # | Título | Slug | Estado |
|---|---|---|---|
| 10 | Cómo presentar deuda técnica al directorio | `como-presentar-deuda-tecnica-al-directorio` | 💡 Idea |
| 11 | El IT Director que el negocio necesita (no el que pide) | `el-it-director-que-el-negocio-necesita` | 💡 Idea |
| 12 | Tecnología como palanca estratégica, no como costo | `tecnologia-como-palanca-estrategica` | 💡 Idea |

---

## Workflow para publicar

```bash
# 1. Crear nuevo post desde la plantilla
cp src/content/posts/_template.mdx \
   src/content/posts/SLUG-DEL-POST.mdx

# 2. Editar el post en VS Code
code src/content/posts/SLUG-DEL-POST.mdx

# 3. Cuando está listo, cambiar published: false → true

# 4. Push — el pipeline lo publica automáticamente
git add src/content/posts/SLUG-DEL-POST.mdx
git commit -m "post: título del post"
git push origin main
```

## Tiempo estimado por post

| Etapa | Tiempo |
|---|---|
| Borrador inicial | 45–60 min |
| Revisión y edición | 20 min |
| Publicar (push) | 2 min |
| **Total** | **~90 min/semana** |
