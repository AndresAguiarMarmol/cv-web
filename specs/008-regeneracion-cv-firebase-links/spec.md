# Spec 008 — Regeneración del CV con Evoluciones Recientes de Apps y Enlaces Firebase

Estado: implementada

## Contexto y objetivo
Diversas aplicaciones del portafolio de **Andrés Aguiar Mármol** han evolucionado significativamente hacia arquitecturas en la nube con **Firebase** (Cloud Firestore, Firebase Auth, Firebase Hosting) y **Google Cloud Run**, incorporando nuevas capacidades de seguridad, sincronización en tiempo real y pruebas automatizadas.

El objetivo de esta especificación es regenerar integralmente los datos del CV (`PROFILE_DATA`), traducciones del resumen (`i18n.js`) y la base de conocimiento (`SKILL.md`) para reflejar el estado real vigente de los **18 proyectos actuales**, actualizando los enlaces hacia **Firebase Hosting (`*.web.app`)** en los despliegues activos (HTTP 200) y conservando las URLs verificadas (HTTP 200) en el resto de apps, sincronizando luego Cloud Firestore (`/cv_profile/main`), Firebase Hosting y GitHub.

---

## Requisitos funcionales (EARS)

### RF-1: Actualización de Enlaces en Vivo Verificados (HTTP 200)
- **RF-1.1:** EL SISTEMA direccionará a **Firebase Hosting (`*.web.app`)** las aplicaciones con despliegue Hosting verificado:
  - **Curriculum Vitae & Portfolio Web:** `https://cv-web-andres-aguiar.web.app/`
  - **Halterofilia Pro:** `https://halterofilia-pro-cloud.web.app/`
- **RF-1.2:** EL SISTEMA mantendrá y completará los enlaces verificados (HTTP 200) del resto de aplicaciones en producción, destacando explícitamente su arquitectura en **Firebase Cloud Firestore** o **Google Cloud Run**:
  - **Ventas NovaPrint (ERP Textil):** `https://andresaguiarmarmol.github.io/ventas-novaprint/`
  - **Landing Page NovaPrint:** `https://andresaguiarmarmol.github.io/landing-page-novaprint/`
  - **Bóveda Digital:** `https://andresaguiarmarmol.github.io/boveda-digital/`
  - **Contabilidad Personal:** `https://andresaguiarmarmol.github.io/contabilidad-personal/`
  - **Momentos Cookie:** `https://andresaguiarmarmol.github.io/momentos-cookie/`

### RF-2: Actualización de Contenidos STAR, Stack Técnico y Trayectoria
- **RF-2.1:** EL SISTEMA actualizará las fichas STAR (`projects`), `experience[0].highlights`, `brandTechnologies`, `corePillars`, `technicalSkills`, `personal.summary`, `targetProfiles` y `executivePitch` con los cambios reales recientes de *Contabilidad Personal* (Firebase Firestore/Auth, aislamiento UID, Face ID/WebAuthn, BTC 8 decimales, 344 tests), *Landing Page NovaPrint* (Firestore `onSnapshot`, Auth, colección `quotes`, ofuscación AST/RC4), *Ventas NovaPrint* (Firestore 10 colecciones, Plan Contable, MercadoPago, SW v3), *Bóveda Digital* (Cloud Run bidireccional PC↔Celular, OTP, tombstones), *Halterofilia Pro* (Firebase Hosting, V3.26.10, AST/RC4, safe-area) y *CV Web* (Firestore + Hosting, pestañas aisladas, 29 tests).
- **RF-2.2:** EL SISTEMA conservará exactamente los **18 proyectos actuales** sin añadir proyectos fuera del alcance aprobado.
- **RF-2.3:** EL SISTEMA mantendrá paridad estricta ES/EN en `assets/js/i18n.js` y añadirá el chip rápido `Firebase` en `#search-section` de `index.html`.

### RF-3: Sincronización Integral (Firestore + Hosting + GitHub)
- **RF-3.1:** EL SISTEMA migrará el nuevo `PROFILE_DATA` a `/cv_profile/main` en Cloud Firestore (`cv-web-andres-aguiar`), redesplegará Firebase Hosting y sincronizará `origin/main` en GitHub.
