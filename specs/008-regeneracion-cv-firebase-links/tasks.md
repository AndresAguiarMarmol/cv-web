# Tareas: Spec 008 — Regeneración del CV con Evoluciones Recientes y Enlaces Firebase

- [x] **T1. Especificación formal y plan técnico (SDD).** RF-1 a RF-3
  - Hecho cuando: Se creen `spec.md`, `plan.md` y `tasks.md` en `specs/008-regeneracion-cv-firebase-links/`.

- [x] **T2. Regeneración de `data.js`, `i18n.js`, `index.html`, `SKILL.md` y `tests/search.test.js`.** RF-1.1, RF-1.2, RF-2.1, RF-2.2, RF-2.3
  - Hecho cuando: Los 18 proyectos y la trayectoria reflejen las evoluciones Firebase/Cloud Run y los 7 enlaces verificados (incluyendo `cv-web-andres-aguiar.web.app` y `halterofilia-pro-cloud.web.app`), y `node --test` pase al 100%.

- [x] **T3. Sincronización en Cloud Firestore y redespliegue en Firebase Hosting.** RF-3.1
  - Hecho cuando: `node scripts/migrate-to-firestore.mjs` actualice `/cv_profile/main` y `firebase deploy --only hosting` publique los 19 archivos limpios en `https://cv-web-andres-aguiar.web.app`.

- [x] **T4. Actualización de `memory.md`, cierre SDD y push a GitHub.** RF-3.1
  - Hecho cuando: `memory.md`, `spec.md` y `tasks.md` estén al día y sincronizados en `origin/main`.
