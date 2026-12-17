# Paquete Visión Ramírez para subir

Contenido: 6 páginas HTML, `style.css`, `app.js`, `assets/` y `llms.txt`.

## Opción 1 (rápida): probar en un subdominio
1. hPanel → Sitios web → Subdominios → crear `nuevo.visionramirez.com`.
2. hPanel → Administrador de archivos → carpeta del subdominio (`public_html/nuevo`).
3. Subir el ZIP, extraerlo y mover el contenido de `visionramirez/` a esa carpeta.
4. Abrir `https://nuevo.visionramirez.com`. El WordPress actual no se toca.

## Opción 2: llevarlo al WordPress
Seguir `PLAN-WORDPRESS.md` (staging, copia de seguridad, redirecciones 301).

## Siempre
- Subir `llms.txt` a la raíz del sitio final (`public_html`).
- Antes de publicar, quitar la franja amarilla "PROTOTIPO" (clase `.draft` en cada HTML).
- No subir contraseñas ni claves al código.
