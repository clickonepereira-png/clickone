# Plan: llevar el rediseño al WordPress de visionramirez.com

Estado actual: WordPress + Elementor + tema JupterX, All in One SEO 5.0.6, WhatsApp (Creame), Smush, Pixel de Facebook, Hostinger Reach.
El prototipo (`index.html`, `cirugia-lasik.html`, `presbicia.html`, `queratocono.html`, `catarata.html`, `dr-ramirez.html`) es la referencia de diseño y contenido.

## Decisión de enfoque (recomendada: B)
- **A. Mantener Elementor/JupterX:** rehacer las páginas con widgets. Menos riesgo, pero la página sigue pesada.
- **B. Tema ligero + bloques nativos (Kadence, GeneratePress o Blocksy):** más rápido y mejor para SEO. Se aplica primero en *staging*; Elementor se retira cuando todas las páginas estén migradas.

## Fases
1. **Preparación (día 1)**
   - Copia de seguridad completa (hPanel → Copias de seguridad) y exportar contenido.
   - Crear sitio *staging* en hPanel (WordPress → Staging). No se toca el sitio en vivo.
   - Medir línea base con PageSpeed (móvil y escritorio) y exportar posiciones de Search Console.
2. **Estructura y URLs (día 1-2)**
   - Conservar los slugs actuales: `/cirugias/cirugia_lasik/`, `/cirugias/presbicia/`, `/cirugias/queratocono/`, `/cirugias/cataratas/`, `/dr-ramirez/`. Así no se pierde posicionamiento.
   - Menú nuevo: Cirugías (Lasik, Presbicia, Queratocono, Catarata) · Dr. Ramírez · Videos · Contacto · botón "Agendar valoración".
   - Redirigir 301 las dos páginas duplicadas `manejo_no_quirurgico_de_la_presbicia-copy` y `-copy-copy` hacia `/cirugias/presbicia/`.
3. **Construcción (día 2-5)**
   - Cargar `style.css` en el tema hijo (o "CSS adicional") y `app.js` como script del tema hijo o con un plugin de snippets (WPCode).
   - Recrear portada y 4 páginas de cirugía con bloques; pegar el HTML del diálogo de cita y los botones `data-cita`.
   - Videos con carga al hacer clic (ya está en `app.js`), sin plugins de video.
4. **SEO y compatibilidad con IA (día 4-5)**
   - AIOSEO: título y descripción por página (textos del prototipo). Schema `MedicalClinic`, `Physician`, `FAQPage` y `MedicalWebPage` como JSON-LD (están en cada archivo del prototipo).
   - Subir `llms.txt` a la raíz del sitio (hPanel → Administrador de archivos → `public_html`).
   - `robots.txt` ya permite el rastreo; no bloquear bots de IA.
   - Verificar con Prueba de resultados enriquecidos de Google y Search Console.
5. **Reseñas de Google**
   - Plugin que muestre reseñas reales del perfil de Google Maps (p. ej. Trustindex o "Widgets for Google Reviews"). Se pega su shortcode en la sección ya reservada en la portada.
   - Agregar también `aggregateRating` al schema solo con datos reales del perfil.
6. **Velocidad (día 5)**
   - Caché y compresión de Hostinger (LiteSpeed Cache), imágenes en WebP con Smush, fuentes locales en vez de Google Fonts, retirar plugins no usados (Jet Elements, Jet Engine, JupiterX Core al migrar).
   - Meta: LCP < 2.5 s en móvil.
7. **Pruebas (día 6)**
   - Formularios: cada botón abre el diálogo y lleva el procedimiento a WhatsApp y al agendamiento.
   - Móvil real, enlaces rotos, redirecciones, accesibilidad básica.
8. **Publicación (día 7)**
   - Pasar de *staging* a producción en hPanel; vaciar caché; reenviar sitemap en Search Console; vigilar 404 por 2 semanas.

## Qué debes hacer tú en hPanel
- Crear la copia de seguridad y el sitio de *staging* (o darme acceso por el conector de Hostinger).
- Subir `llms.txt` a `public_html` si no lo hago yo.
- Activar SSL y comprobar que el dominio apunta a Hostinger.
- Crear la clave de Google para el plugin de reseñas, si el plugin elegido la pide.
- Aprobar la publicación final.

## Pendientes de contenido
Fotos del consultorio y del doctor · texto médico final sobre molestias y recuperación · año y nombre de la cirugía de la que fue pionero · parámetros que acepta `agendamiento.visionramirez.com`.

## Riesgos
- Cambiar el tema puede romper páginas viejas (noticias, publicaciones): se revisan en *staging* antes de publicar.
- Cambiar slugs sin redirección 301 haría perder posicionamiento: por eso se conservan.
