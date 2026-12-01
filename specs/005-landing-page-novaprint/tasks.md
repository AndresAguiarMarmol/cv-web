# Tareas: Spec 005 — Incorporación de Landing Page NovaPrint con Enlace en Vivo

- [x] **T1. Especificación formal y plan técnico (SDD).** RF-1 a RF-4
  - Hecho cuando: Se creen `spec.md`, `plan.md` y `tasks.md` en `specs/005-landing-page-novaprint/`.

- [x] **T2. Soporte seguro de logros con URL en search.js y prueba unitaria.** RF-3.1, RNF-2
  - Hecho cuando: `filtrarExperiencia()` soporte `string` y `{ text, url, urlLabel }` preservando `url` intacta y pase el nuevo test en `tests/search.test.js`.

- [x] **T3. Incorporación de Landing Page NovaPrint en data.js, UI (main.js/index.html) y SKILL.md.** RF-1.1, RF-1.2, RF-1.3, RF-2.1, RF-2.2, RF-4.1
  - Hecho cuando: Aparezca en Trayectoria (*Desarrollador de Software Independiente & Arquitectura Cloud*) con botón clicable a `https://andresaguiarmarmol.github.io/landing-page-novaprint/`, y como caso STAR #18 en Casos de Éxito con botón *"Ver sitio en vivo"* en tarjeta y modal.

- [x] **T4. Verificación integral, documentación (`memory.md`, `AGENTS.md`) y push a GitHub.** RNF-1 a RNF-3
  - Hecho cuando: `node -c` y `node --test` pasen al 100%, se actualicen `memory.md`, `AGENTS.md`, `spec.md` y `tasks.md`, y se suba a `origin/main`.
