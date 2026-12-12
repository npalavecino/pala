# Política de seguridad

Gracias por ayudar a mantener seguro nmpalavecinov.com.

## Cómo reportar una vulnerabilidad

**No abras un issue público.** Usa uno de estos canales privados:

1. **GitHub:** pestaña *Security* → **Report a vulnerability** (reporte privado de vulnerabilidades).
2. **Correo:** hola@nmpalavecinov.com, con el asunto `[security]`.

Incluye, si puedes:
- qué encontraste y dónde (URL, archivo o componente);
- los pasos para reproducirlo;
- el impacto que crees que tiene.

## Qué puedes esperar

| | |
|---|---|
| Acuse de recibo | dentro de 72 horas |
| Evaluación inicial | dentro de 7 días |
| Corrección | según la severidad; te mantengo al tanto |

Si quieres, te doy crédito en el `CHANGELOG.md` cuando el problema esté corregido.

## Alcance

**Dentro del alcance:**
- el sitio https://nmpalavecinov.com y sus APIs (`/api/*`);
- el código de este repositorio, incluidos el pipeline de CI/CD y la imagen Docker.

**Fuera del alcance:**
- ataques de denegación de servicio, carga masiva o spam automatizado;
- ingeniería social o phishing;
- ataques físicos o contra la infraestructura de terceros (Cloudflare, Hetzner, GitHub, Resend);
- hallazgos de escáneres automáticos sin una prueba de impacto real;
- encabezados o configuraciones que solo son "mejores prácticas" sin un vector de ataque concreto.

## Puerto seguro

Si actúas de buena fe, respetas el alcance, no accedes a datos de otras personas, no degradas el servicio y me das tiempo razonable para corregir antes de publicar, no tomaré acciones legales en tu contra.

## Medidas de seguridad

El resumen de las capas de protección está en la sección *Seguridad* del [README](README.md#seguridad). En corto:
- análisis automáticos en cada cambio: dependencias, secretos, SAST, configuración, escaneo de la imagen y DAST;
- el servidor no expone credenciales al repositorio: se despliega solo, descargando la imagen;
- Dependabot mantiene al día las dependencias, las GitHub Actions y la imagen base.
