# Spec 004 — Navegación Exclusiva por Pestañas (Inicio Aislado)

Estado: implementada

## Contexto y objetivo
El portfolio y currículum web de **Andrés Aguiar Mármol** mostraba todas sus secciones apiladas verticalmente en una sola página larga (`#hero`, `#resumen`, `#pilares`, `#search-section`, `#proyectos`, `#skills`, `#trayectoria`, `#certificaciones`, `#aptitudes`, `#contacto`).

El objetivo de esta funcionalidad es transformar la navegación en una experiencia limpia por pestañas (SPA por vistas) donde:
1. **Al iniciar la aplicación**, se muestra exclusivamente la pantalla de **Inicio (`#hero`)**, sin permitir acceso mediante scroll vertical hacia el resto de pestañas.
2. **Las demás secciones permanecen ocultas** y se visualizan únicamente cuando el usuario selecciona su opción respectiva en la barra de navegación (escritorio o móvil) o mediante controles de acción dedicados (p. ej., CTA *"Ver Casos de Éxito"* o botón *"Buscar"*).
3. **La exportación e impresión a PDF (`@media print`)** continúa mostrando el currículum íntegro en su totalidad, independientemente de la pestaña activa en pantalla.

---

## Usuarios
- **Reclutador / Headhunter:** Recibe una portada ejecutiva limpia y sin distracciones, eligiendo bajo demanda la pestaña que desea revisar (Resumen 30s, Casos de Éxito, Trayectoria, Formación, etc.).
- **Usuario Móvil:** Evita desplazamientos interminables al navegar directamente a cada pestaña desde el menú desplegable.
- **Evaluador que exporta PDF:** Obtiene siempre el currículum completo al usar *Descargar CV* o `Ctrl + P`.

---

## Definiciones
- **Pestaña activa (`activeTab`):** Identificador de la vista única visible en pantalla. Valores soportados: `hero`, `resumen`, `pilares`, `proyectos`, `skills`, `trayectoria`, `certificaciones`, `buscar`, `contacto`.
- **Pantalla de inicio:** Vista `hero` (Hero Section + Footer compacto + barra flotante de acciones).
- **Mapeo de secciones por pestaña:**
  - `hero` → `['hero']`
  - `resumen` → `['resumen']`
  - `pilares` → `['pilares']`
  - `proyectos` → `['proyectos']`
  - `skills` → `['skills']`
  - `trayectoria` → `['trayectoria']`
  - `certificaciones` → `['certificaciones', 'aptitudes']`
  - `buscar` → `['search-section']` cuando no hay consulta activa; y `['search-section', ...seccionesConResultados]` (`proyectos`, `skills`, `trayectoria`) cuando existe una búsqueda con coincidencias.
  - `contacto` → `['contacto']`

---

## Requisitos funcionales (EARS)

### RF-1: Estado inicial exclusivo en Inicio
- **RF-1.1:** CUANDO la aplicación inicia, EL SISTEMA mostrará únicamente la vista `hero` (pantalla de inicio) y ocultará todas las demás secciones (`hidden`, `aria-hidden="true"`).
- **RF-1.2:** MIENTRAS el usuario permanezca en la vista `hero`, EL SISTEMA impedirá acceder mediante desplazamiento vertical (scroll) al contenido de las demás pestañas.

### RF-2: Activación exclusiva por opción de navegación
- **RF-2.1:** CUANDO el usuario selecciona una pestaña en el menú de escritorio, menú móvil, logotipo (`AA`) o CTA interno (como *"Ver Casos de Éxito"*), EL SISTEMA ocultará las secciones de la pestaña anterior, mostrará exclusivamente las secciones de la pestaña elegida y desplazará la vista a la parte superior (`scrollTo(0, 0)`).
- **RF-2.2:** EL SISTEMA marcará visual y semánticamente (`active`, `aria-current="page"`) el enlace correspondiente a la pestaña activa tanto en navegación de escritorio como móvil.
- **RF-2.3:** CUANDO el usuario selecciona una pestaña desde el menú móvil, EL SISTEMA cerrará automáticamente dicho menú desplegable.
- **RF-2.4:** SI el usuario solicita una pestaña inválida o inexistente, ENTONCES EL SISTEMA recurrirá de forma segura a la pestaña `hero`.

### RF-3: Integración del Buscador y Formación
- **RF-3.1:** EL SISTEMA incluirá una opción dedicada **"Buscar"** en la navegación (escritorio y móvil) que activa la pestaña `buscar` mostrando `#search-section`.
- **RF-3.2:** MIENTRAS la pestaña `buscar` esté activa y el usuario introduzca un término con coincidencias, EL SISTEMA mostrará dinámicamente debajo del buscador únicamente las secciones filtradas (`#proyectos`, `#skills`, `#trayectoria`) que contengan coincidencias, manteniendo el resaltado `<mark>` y contador de Spec 001.
- **RF-3.3:** CUANDO el usuario active la pestaña **Formación** (`certificaciones`), EL SISTEMA mostrará tanto `#certificaciones` (Certificaciones & Educación) como `#aptitudes` (Aptitudes, Idiomas & Disciplina).

### RF-4: Historial del navegador y controles auxiliares
- **RF-4.1:** CUANDO el usuario navega entre pestañas y luego pulsa Atrás/Adelante en el navegador (`popstate`), EL SISTEMA restaurará la pestaña correspondiente al estado del historial (o `hero` por defecto).
- **RF-4.2:** CUANDO el usuario pulsa el botón `↑` de la barra flotante o *"Volver arriba"* estando en una pestaña secundaria, EL SISTEMA regresará a la pantalla de Inicio (`hero`).

### RF-5: Integridad en impresión / PDF
- **RF-5.1:** CUANDO el usuario dispara la impresión o descarga en PDF (`window.print()` o `Ctrl + P`), EL SISTEMA garantizará mediante `@media print` que todas las secciones de contenido del CV se impriman completas y visibles, independientemente de cuál sea la pestaña activa en pantalla.

---

## Requisitos no funcionales
- **RNF-1 (Cero Compilación):** Implementación en JavaScript Vanilla modular (`assets/js/tabs.js`), HTML5 semántico y CSS3, compatible con `file://` y GitHub Pages.
- **RNF-2 (Cobertura de Pruebas):** Lógica pura de pestañas cubierta en `tests/tabs.test.js` ejecutada con `node --test`, manteniendo en verde también `tests/search.test.js` y `tests/i18n.test.js`.
- **RNF-3 (Paridad Bilingüe ES/EN):** Toda nueva etiqueta de navegación (`nav_search`, etc.) contará con traducción exacta en ambos idiomas en `assets/js/i18n.js`.
- **RNF-4 (Accesibilidad):** Atributos `aria-current="page"`, `aria-hidden` sincronizados y contraste WCAG AA en modo claro y oscuro.
