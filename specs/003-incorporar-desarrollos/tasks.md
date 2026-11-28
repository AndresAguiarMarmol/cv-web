# Tareas: Spec 003 — Incorporación de Desarrollos (Contabilidad Personal, Aprendiendo a Leer y CV Web)

- [x] **T1. Especificación formal y modelado técnico de datos (SDD).** RF-1.1, RF-1.2, RF-1.3
  - Hecho cuando: Se creen `spec.md`, `plan.md` y `tasks.md` en `specs/003-incorporar-desarrollos/` definiendo con precisión los 3 desarrollos, métricas y categorías.

- [x] **T2. Implementación de los 3 proyectos y actualización de categorías en data.js.** RF-1.1, RF-1.2, RF-1.3, RF-1.4, RF-1.5
  - Hecho cuando: Se incorporen en `PROFILE_DATA.projects` los proyectos `proj-contabilidad-personal`, `proj-aprendiendo-a-leer` y `proj-cv-web-andres`; se actualicen los conteos de `filterCategories` a 17 totales (5 gestión, 5 web, 2 sports, 3 leadership, 2 dev); y se actualice `personal.summary`, `targetProfiles.developer` y `technicalSkills`.

- [x] **T3. Sincronización de internacionalización y chips de búsqueda.** RF-2.1, RF-2.2, RF-3.1, RF-3.2
  - Hecho cuando: Se verifique la paridad estricta entre `es` y `en` en `assets/js/i18n.js` y se añadan los chips interactivos en `#search-section` de `index.html`.

- [x] **T4. Ejecución de suite de tests, validación sintáctica y actualización de memory.md.** RNF-1, RNF-2, RNF-3
  - Hecho cuando: `node -c` valide los scripts modificados, `node --test` pase con 100% de éxito en todos los tests de búsqueda e i18n, y `memory.md` quede actualizado según las directrices de `AGENTS.md`.
