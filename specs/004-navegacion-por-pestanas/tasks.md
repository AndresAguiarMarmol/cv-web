# Tareas: Spec 004 — Navegación Exclusiva por Pestañas (Inicio Aislado)

- [x] **T1. Especificación formal y plan técnico (SDD).** RF-1 a RF-5
  - Hecho cuando: Se creen `spec.md`, `plan.md` y `tasks.md` en `specs/004-navegacion-por-pestanas/`.

- [x] **T2. Módulo puro de navegación por pestañas y suite unitaria.** RF-1.1, RF-2.4, RF-3.2, RF-3.3
  - Hecho cuando: Se cree `assets/js/tabs.js` y `tests/tabs.test.js`, pasando al 100% con `node --test`.

- [x] **T3. Maquetado de pestañas, estilos visuales/impresión e i18n.** RF-1.1, RF-1.2, RF-2.2, RF-3.1, RF-5.1
  - Hecho cuando: Se actualicen `index.html`, `assets/css/custom.css` y `assets/js/i18n.js` ocultando por defecto todas las secciones salvo `#hero`, agregando Inicio y Buscar a la navegación con paridad ES/EN y protegiendo `@media print`.

- [x] **T4. Orquestación interactiva en main.js (clics, popstate y búsqueda).** RF-2.1, RF-2.3, RF-3.2, RF-4.1, RF-4.2
  - Hecho cuando: `assets/js/main.js` controle las pestañas con `TabsModule`, soporte historial Atrás/Adelante, cierre el menú móvil, enlace CTAs internos e integre la pestaña Buscar sin afectar las pestañas individuales.

- [x] **T5. Verificación integral, documentación (`AGENTS.md`, `memory.md`) y despliegue a GitHub.** RNF-1 a RNF-4
  - Hecho cuando: `node -c` y `node --test` pasen al 100%, se actualicen `AGENTS.md`, `memory.md`, `spec.md` y `tasks.md`, y se realice commit + push a `origin/main`.
