# Tareas: Spec 007 — Migración de Datos y App a Firebase

- [x] **T1. Especificación formal y plan técnico (SDD).** RF-1 a RF-4
  - Hecho cuando: Se creen `spec.md`, `plan.md` y `tasks.md` en `specs/007-migracion-firebase/`.

- [x] **T2. Provisionamiento de proyecto Firebase, Web App y Cloud Firestore.** RF-1.1
  - Hecho cuando: Exista el proyecto `cv-web-andres-aguiar`, su Web App registrada y la instancia Cloud Firestore `(default)` activa en `southamerica-west1`.

- [x] **T3. Reglas de seguridad (`firestore.rules` vía `firestore-rules-author`) y configuración de Hosting (`firebase.json`, `.firebaserc`, `firestore.indexes.json`).** RF-3.1, RF-4.1
  - Hecho cuando: Las reglas sean redactadas por el subagente especialista y los archivos de configuración de Firebase queden listos.

- [x] **T4. Implementación de `firebase-config.js`, `firebase-data.js`, `scripts/migrate-to-firestore.mjs`, integración mínima en `index.html`/`main.js` y tests unitarios.** RF-1.2, RF-2.1, RF-2.2, RF-2.3, RNF-3
  - Hecho cuando: `node -c` y `node --test` pasen al 100% incluyendo `tests/firebase-data.test.js`.

- [x] **T5. Migración real de `PROFILE_DATA` a Firestore y despliegue a Firebase Hosting.** RF-1.1, RF-4.1
  - Hecho cuando: `scripts/migrate-to-firestore.mjs` verifique `/cv_profile/main` en producción y `https://cv-web-andres-aguiar.web.app` responda HTTP 200 sirviendo la app conectada a Firestore.

- [x] **T6. Documentación (`AGENTS.md`, `memory.md`), cierre SDD y push a GitHub.** RNF-1, RNF-2
  - Hecho cuando: `AGENTS.md`, `memory.md`, `spec.md` y `tasks.md` estén actualizados y sincronizados en `origin/main`.
