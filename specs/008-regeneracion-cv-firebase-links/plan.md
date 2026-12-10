# Plan Técnico: Spec 008 — Regeneración del CV con Evoluciones Recientes y Enlaces Firebase

## 1. Matriz de enlaces definitivos (todos verificados HTTP 200)
| Proyecto | ID | Enlace en vivo (`liveUrl` & `experience[0]`) | Backend / Nube |
| :--- | :--- | :--- | :--- |
| Curriculum Vitae & Portfolio Web | `proj-cv-web-andres` | `https://cv-web-andres-aguiar.web.app/` | Firebase Hosting + Cloud Firestore |
| Halterofilia Pro | `proj-halterofilia-pro` | `https://halterofilia-pro-cloud.web.app/` | Firebase Hosting (`halterofilia-pro-cloud`) |
| Ventas NovaPrint (ERP Textil) | `proj-novaprint-erp` | `https://andresaguiarmarmol.github.io/ventas-novaprint/` | Firebase Cloud Firestore (`administracion-novaprint`) |
| Landing Page NovaPrint | `proj-landing-novaprint` | `https://andresaguiarmarmol.github.io/landing-page-novaprint/` | Firebase Cloud Firestore + Auth (`novaprint-chile-web`) |
| Contabilidad Personal | `proj-contabilidad-personal` | `https://andresaguiarmarmol.github.io/contabilidad-personal/` | Firebase Cloud Firestore + Auth (`mi-propia-contabilidad`) |
| Bóveda Digital | `proj-boveda-digital` | `https://andresaguiarmarmol.github.io/boveda-digital/` | Google Cloud Run (sincronización bidireccional) |
| Momentos Cookie | `proj-momentos-cookie` | `https://andresaguiarmarmol.github.io/momentos-cookie/` | PWA Offline-First (Service Worker) |

## 2. Archivos a actualizar
1. `assets/js/data.js`: Regeneración completa de `PROFILE_DATA` (18 proyectos, 7 con `liveUrl` + 7 logros con enlace clicable en `experience[0].highlights`, ecosistema Firebase en `brandTechnologies`, `technicalSkills`, `personal`, `executivePitch`, `corePillars`).
2. `assets/js/i18n.js`: Actualización de `hero_summary` en `es` y `en` manteniendo paridad exacta.
3. `index.html`: Incorporación del chip de búsqueda rápida `Firebase`.
4. `.agents/skills/sdd/SKILL.md`: Sincronización del perfil maestro con las evoluciones y enlaces vigentes.
5. `tests/search.test.js`: Actualización de aserciones de enlaces Firebase (`halterofilia-pro-cloud.web.app` y `cv-web-andres-aguiar.web.app`).
6. Despliegue y sincronización: `node --test` → `node scripts/migrate-to-firestore.mjs` → `firebase deploy --only hosting` → `memory.md` → `git push origin main`.
