# Plan Técnico: Spec 004 — Navegación Exclusiva por Pestañas (Inicio Aislado)

## 1. Arquitectura y flujo de componentes

```mermaid
graph TD
  TABS[assets/js/tabs.js <br> Funciones puras de estado y visibilidad] --> MAIN[assets/js/main.js <br> Orquestación DOM, eventos click/popstate y búsqueda]
  I18N[assets/js/i18n.js <br> Etiquetas bilingües nav_home, nav_search] --> MAIN
  SEARCH[assets/js/search.js <br> Filtrado en vivo para pestaña buscar] --> MAIN
  MAIN --> HTML[index.html <br> Paneles data-tab-panel ocultos por defecto salvo #hero]
  CSS[assets/css/custom.css <br> Transición fadeInTab, .nav-link.active y @media print] --> HTML
  TABS --> TEST[tests/tabs.test.js <br> Suite nativa node --test]
```

---

## 2. Módulo puro (`assets/js/tabs.js`)

Exportación dual UMD/CommonJS (`window.TabsModule` en navegador, `module.exports` en Node.js).

| Símbolo / Función | Parámetros | Retorno | Cobertura RF |
| :--- | :--- | :--- | :--- |
| `PESTANA_INICIAL` | — | `'hero'` | RF-1.1 |
| `PESTANAS_VALIDAS` | — | `['hero', 'resumen', 'pilares', 'proyectos', 'skills', 'trayectoria', 'certificaciones', 'buscar', 'contacto']` | RF-2.1 |
| `SECCIONES_PANEL` | — | `['hero', 'resumen', 'pilares', 'search-section', 'proyectos', 'skills', 'trayectoria', 'certificaciones', 'aptitudes', 'contacto']` | RF-1.1 |
| `esPestanaValida(tabId)` | `(tabId: string)` | `boolean` | RF-2.4 |
| `normalizarPestana(entrada)` | `(entrada: string)` | `string` (limpia `#`, minúsculas, fallback a `'hero'`) | RF-2.4, RF-4.1 |
| `obtenerSeccionesVisibles(tabId, contextoBusqueda)` | `(tabId: string, ctx?: { activo: boolean, tieneProyectos: boolean, tieneSkills: boolean, tieneExperiencia: boolean })` | `Array<string>` de IDs de `<section>` que deben mostrarse | RF-1.1, RF-2.1, RF-3.2, RF-3.3 |

### Reglas de `obtenerSeccionesVisibles`:
- `'hero'` → `['hero']`
- `'resumen'` → `['resumen']`
- `'pilares'` → `['pilares']`
- `'proyectos'` → `['proyectos']`
- `'skills'` → `['skills']`
- `'trayectoria'` → `['trayectoria']`
- `'certificaciones'` → `['certificaciones', 'aptitudes']`
- `'contacto'` → `['contacto']`
- `'buscar'`:
  - Siempre incluye `'search-section'`.
  - Si `ctx && ctx.activo`: agrega `'proyectos'` si `ctx.tieneProyectos`, `'skills'` si `ctx.tieneSkills`, `'trayectoria'` si `ctx.tieneExperiencia`.
  - Si no hay búsqueda activa: solo `['search-section']`.

---

## 3. Cambios detallados por archivo

1. **`assets/js/tabs.js` (Nuevo):** Implementación de constantes y funciones puras descritas arriba.
2. **`tests/tabs.test.js` (Nuevo):** Pruebas unitarias nativas con `node:test` y `node:assert/strict` para todas las funciones y casos límite.
3. **`assets/js/i18n.js`:** Añadir clave `nav_search` (`'Buscar'` / `'Search'`) y `back_to_home` (`'Volver al inicio'` / `'Back to Home'`) con paridad exacta entre `es` y `en`.
4. **`index.html`:**
   - Cargar `<script src="assets/js/tabs.js"></script>` antes de `main.js`.
   - Añadir enlace **Inicio** (`data-tab="hero"`, `data-i18n="nav_home"`) y botón/enlace **Buscar** (`data-tab="buscar"`, `data-i18n="nav_search"`) en la barra de navegación de escritorio y en `#mobile-menu`.
   - Añadir `data-tab="hero"` al logotipo del header, `data-tab="proyectos"` al CTA *"Ver Casos de Éxito"* del Hero, y `data-tab="hero"` a los enlaces *"Volver arriba"* del footer y del FAB.
   - Marcar cada `<section>` principal con `data-tab-panel` y la clase `hidden` en todas excepto `#hero` (evitando parpadeo / FOUC al cargar la página).
   - Cambiar `<main class="pt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">` por `<main class="pt-24 pb-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-5rem)]">` y aplicar espaciado vertical (`mt-16`) a `#aptitudes` y a las secciones mostradas bajo `#search-section` cuando comparten vista.
5. **`assets/css/custom.css`:**
   - Añadir animación sutil `.tab-panel-enter` (`fadeInTab`) respetando `@media (prefers-reduced-motion: reduce)`.
   - Añadir estilo `.nav-link.active` y `.mobile-nav-link.active` con indicador visual limpio (modo claro y oscuro).
   - En `@media print`: asegurar `main > section[data-tab-panel] { display: block !important; }` (excepto `#search-section` y `#contacto` si corresponde, o mantener `#search-section` oculto como ya estaba) y restaurar separación entre secciones impresas.
6. **`assets/js/main.js`:**
   - Reemplazar el `IntersectionObserver` en `setupNavigation()` por `initTabs()` + `setActiveTab(tabId, options)`.
   - Al arrancar (`DOMContentLoaded`), invocar `setActiveTab('hero', { pushHistory: false, scrollTop: false })` y normalizar la URL con `history.replaceState` si es posible (tolerante a `file://`).
   - Interceptar clics en todos los elementos `[data-tab]` (`e.preventDefault()`), activar la pestaña correspondiente, actualizar `aria-current="page"` y `aria-hidden`, cerrar menú móvil y hacer `window.scrollTo({ top: 0, behavior: 'instant' })`.
   - Escuchar `popstate` para navegación Atrás/Adelante del navegador.
   - En `setupSearch()`, cuando `currentTab === 'buscar'`, actualizar las secciones visibles con `TabsModule.obtenerSeccionesVisibles('buscar', ctx)` para que aparezcan debajo los bloques filtrados coincidentes; y al salir de la pestaña `buscar`, restaurar el renderizado completo de habilidades, proyectos y experiencia para las pestañas individuales (sin contaminar la pestaña de Proyectos con un filtro de texto olvidado).
7. **`AGENTS.md` y `memory.md`:** Documentar la arquitectura de pestañas y los nuevos pasos de prueba.
