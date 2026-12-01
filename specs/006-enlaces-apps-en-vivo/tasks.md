# Tareas: Spec 006 — Enlaces de Acceso en Vivo (Bóveda Digital, Halterofilia Pro y Contabilidad Personal)

- [x] **T1. Especificación formal y plan técnico (SDD).** RF-1 a RF-3
  - Hecho cuando: Se creen `spec.md`, `plan.md` y `tasks.md` en `specs/006-enlaces-apps-en-vivo/`.

- [x] **T2. Incorporación de URLs verificadas en `data.js`, `SKILL.md` y pruebas unitarias.** RF-1.1, RF-2.1, RF-2.2, RF-3.1
  - Hecho cuando: Los 3 desarrollos cuenten con `liveUrl` en `projects` y enlace clicable en `experience[0].highlights`, y el test de `tests/search.test.js` verifique la preservación de sus URLs.

- [x] **T3. Verificación técnica, actualización de `memory.md` y despliegue en GitHub.** RNF-1, RNF-2
  - Hecho cuando: `node -c` y `node --test` pasen al 100%, `memory.md` esté actualizado y se realice commit + push a `origin/main`.
