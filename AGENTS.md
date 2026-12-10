# AGENTS.md — Portfolio & Curriculum Web (CV Web)

Guía para agentes de IA que trabajen en este proyecto.

## Memoria del proyecto (`memory.md`) — OBLIGATORIO
`memory.md` guarda todo lo que debe preservarse entre sesiones: la estructura de los datos (`PROFILE_DATA`), las decisiones de diseño/arquitectura vigentes y el historial de cambios.

1. **Al empezar cualquier tarea:** leer `memory.md` completo antes de tocar código.
2. **Durante la tarea:** respetar la estructura de datos en `assets/js/data.js` y las decisiones vigentes. Si un cambio altera la estructura de datos, asegurar que no cause excepciones al renderizar en `main.js`.
3. **Al terminar cualquier tarea que cambie algo:** actualizar `memory.md`:
   - Sección 1 si cambia la estructura de `PROFILE_DATA` o persistencia en `localStorage`.
   - Sección 2 si se toma, cambia o elimina una decisión arquitectónica o de diseño.
   - Sección 3: añadir arriba una entrada con la fecha y un resumen breve del cambio.
4. Si `memory.md` y el código no coinciden, avisar al usuario antes de seguir.

---

## Descripción del proyecto
Sitio web profesional, interactivo y de alto rendimiento que actúa como Portfolio y Curriculum Vitae digital de **Andres Aguiar** (Analista de Sistemas TI con más de 40 años de trayectoria en operaciones, desarrollo Python/SQL, adopción práctica de Inteligencia Artificial y finanzas tecnológicas).

El sitio permite a reclutadores, líderes técnicos y clientes:
- Explorar el resumen ejecutivo (Elevator Pitch en 30 segundos).
- Filtrar y analizar casos de estudio y proyectos en formato STAR (Situación, Tarea, Acción, Resultado).
- Revisar habilidades técnicas estructuradas y trayectoria laboral detallada.
- Validar certificaciones oficiales con enlaces de verificación y descarga directa de PDFs.
- Cambiar entre temas Claro y Oscuro con persistencia automática.
- Descargar o imprimir un CV ejecutivo en PDF optimizado mediante estilos `@media print`.

---

## Stack y restricciones técnicas
- **HTML5 semántico:** `index.html` con estructura accesible y metadatos SEO/Open Graph completos.
- **Tailwind CSS via CDN:** Configurado directamente en el `<head>` de `index.html` con soporte de modo oscuro por clase (`darkMode: 'class'`).
- **CSS personalizado:** `assets/css/custom.css` para variables de tema, efectos de glassmorphism, animaciones, modales nativos y reglas críticas de impresión (`@media print`).
- **JavaScript Vanilla puro (sin compilación ni bundlers):**
  - `assets/js/data.js`: Respaldo local / fuente offline de `PROFILE_DATA` y origen del seed hacia Cloud Firestore.
  - `assets/js/firebase-config.js`: Configuración pública de la Firebase Web App (`cv-web-andres-aguiar`).
  - `assets/js/firebase-data.js`: Cliente puro de lectura en Cloud Firestore (`/cv_profile/main` vía REST API v1) con validación estructural y fallback automático a `data.js` (`window.FirebaseDataModule`).
  - `assets/js/i18n.js`: Catálogo bilingüe (ES/EN) y funciones puras de internacionalización (`window.I18nModule`).
  - `assets/js/search.js`: Funciones puras de búsqueda, normalización diacrítica y resaltado (`window.SearchModule`).
  - `assets/js/tabs.js`: Funciones puras de navegación exclusiva por pestañas e inicio aislado (`window.TabsModule`).
  - `assets/js/main.js`: Lógica de hidratación dinámica del DOM (local + Cloud Firestore), gestión de tema, pestañas, filtros, modales y eventos interactivos.
- **Firebase (Cloud Firestore + Hosting):**
  - `firestore.rules`, `firestore.indexes.json`, `firebase.json`, `.firebaserc` y `scripts/migrate-to-firestore.mjs`.
- **Iconografía:** Lucide Icons cargado vía CDN (`window.lucide.createIcons()`).
- **Compatibilidad directa:** Debe poder visualizarse abriendo `index.html` con doble clic (`file://`) o mediante un servidor estático ligero (`npx serve`, `python -m http.server`).

---

## Estilo de código y buenas prácticas
- **Separación estricta de responsabilidades:**
  - Los datos y textos viven en `assets/js/data.js`. No cablear información personal o profesional en duro en `index.html` si corresponde al perfil.
  - El renderizado e interactividad vive en `assets/js/main.js`.
  - Los estilos de apoyo e impresión viven en `assets/css/custom.css`.
- **Accesibilidad:** Uso de `<dialog>` nativo para modales, etiquetas accesibles (`aria-*`) y contraste que cumpla WCAG AA tanto en modo claro como en modo oscuro.
- **Diseño Mobile-First y Responsivo:** Todos los componentes deben verse y comportarse de forma impecable en pantallas pequeñas (móviles) y monitores de escritorio.
- **Rigor en la impresión:** Cada ajuste visual que afecte a secciones clave debe comprobarse contra `@media print` para evitar saltos de página inadecuados o fondos oscuros que gasten tinta.

---

## Cómo probar
1. **Inicio aislado y navegación por pestañas:** Abrir `index.html` y verificar que al arrancar se muestra únicamente la pantalla de **Inicio** (`#hero`) sin permitir scroll hacia abajo a otras secciones. Probar cada opción del menú (Inicio, Resumen 30s, Especialidad, Casos de Éxito, Stack Técnico, Trayectoria, Formación, Buscar y Contacto) comprobando que solo se muestra la pestaña activa, que el indicador `aria-current="page"` se actualiza y que los botones Atrás/Adelante del navegador funcionan sin errores en consola.
2. **Pestaña Buscar:** Abrir la opción **Buscar** en la barra superior, escribir términos (ej. `Python`, `Contabilidad`, `Alcasa`) y comprobar que debajo del buscador se despliegan solo las secciones con coincidencias resaltadas.
3. **Tema Claro / Oscuro e Idioma ES/EN:** Probar los botones de cambio de tema e idioma (en escritorio y menú móvil) y comprobar persistencia al recargar (`localStorage.getItem('theme')`, `localStorage.getItem('cv-web-lang')`).
4. **Filtros de proyectos:** Probar los botones de filtro en la pestaña **Casos de Éxito** y abrir modales de detalle STAR comprobando cierre con botón ✖, fondo o Escape.
5. **Validación de certificaciones:** Abrir la pestaña **Formación** (que agrupa Certificaciones, Educación y Aptitudes) y probar los enlaces para abrir certificados oficiales en PDF y páginas de validación.
6. **Comprobación de impresión (PDF):** Desde cualquier pestaña (incluido Inicio), presionar `Ctrl + P` o el botón "Descargar CV" para verificar que el documento impreso incluye **todas las secciones del CV completas**.
7. **Vista móvil y pruebas unitarias:** Probar en emulación móvil (375x667px o 390x844px) verificando el cierre automático del menú hamburguesa al cambiar de pestaña, y ejecutar `node --test` (100% verde).
8. **Firebase Hosting & Cloud Firestore:** Tras cambios en `assets/js/data.js`, sincronizar Firestore con `node scripts/migrate-to-firestore.mjs`; para desplegar cambios en producción usar `npx -y firebase-tools@latest deploy --only firestore,hosting --project cv-web-andres-aguiar`.

---

## Formato de respuesta al terminar una tarea
- Resumen de 3-4 líneas de lo creado o cambiado.
- Pasos para probarlo.
- Decisiones tomadas por cuenta propia que el usuario deba revisar.
- Confirmar que `memory.md` se ha actualizado.
