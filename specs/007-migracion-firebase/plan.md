# Plan Técnico: Spec 007 — Migración de Datos y App a Firebase

## 1. Arquitectura

```mermaid
graph TD
  SEED[scripts/migrate-to-firestore.mjs <br> Lee data.js -> sube a Firestore] --> FS[(Cloud Firestore <br> cv-web-andres-aguiar <br> /cv_profile/main)]
  RULES[firestore.rules <br> read: solo /cv_profile/main <br> write: false] --> FS
  FS -->|REST API v1 HTTPS| FDATA[assets/js/firebase-data.js <br> Deserialización + validación + fallback]
  LOCAL[assets/js/data.js <br> Respaldo local / offline] --> FDATA
  FDATA --> MAIN[assets/js/main.js <br> Rehidratación sin alterar estado activo]
  HOST[Firebase Hosting <br> https://cv-web-andres-aguiar.web.app] --> HTML[index.html + assets/**]
  FDATA --> TEST[tests/firebase-data.test.js <br> node --test]
```

## 2. Componentes clave

1. **Proyecto Firebase (`cv-web-andres-aguiar`):**
   - Proyecto nuevo creado vía `npx -y firebase-tools@latest projects:create`.
   - Web App registrada vía `apps:create WEB` y configuración obtenida vía `apps:sdkconfig WEB`.
   - Base de datos Cloud Firestore `(default)` en `southamerica-west1` (Santiago, Chile).
2. **`firestore.rules` (delegado a `firestore-rules-author`):**
   - `rules_version = '2';`
   - Lectura pública restringida exclusivamente a `/cv_profile/main`.
   - Escritura prohibida desde cliente (`allow write: if false;`) y default deny global.
3. **`assets/js/firebase-config.js` y `assets/js/firebase-data.js`:**
   - Configuración pública del proyecto (`projectId`, `databaseId: '(default)'`, `collection: 'cv_profile'`, `documentId: 'main'`).
   - Serializadores/deserializadores puros (`toFirestoreValue`, `fromFirestoreValue`, `toFirestoreDocument`, `fromFirestoreDocument`) y cargador con fallback (`cargarPerfilDesdeFirestore`) usando Firestore REST API v1 — compatible con `https://`, `file://` y `node --test` sin bundlers ni dependencias npm.
4. **`scripts/migrate-to-firestore.mjs`:**
   - Lee `PROFILE_DATA` desde `assets/js/data.js`, obtiene el token OAuth de la sesión activa de Firebase CLI (o `GOOGLE_APPLICATION_CREDENTIALS` / `FIREBASE_TOKEN`), escribe `/cv_profile/main` vía REST API v1 y valida con un `GET` que el documento almacenado coincida en proyectos, experiencia, habilidades y certificaciones.
5. **`firebase.json` y `.firebaserc`:**
   - Hosting sirve `.` ignorando `specs/**`, `tests/**`, `scripts/**`, `docs/**`, `.agents/**`, `.git/**`, `AGENTS.md`, `memory.md`, `firebase.json`, `.firebaserc`, `firestore.rules`, `firestore.indexes.json`, `node_modules/**`.
6. **Integración mínima en `index.html` y `assets/js/main.js`:**
   - Solo carga de scripts en `index.html` e invocación de `hydrateFromFirestore()` en `main.js` que re-renderiza respetando `currentTab`, `currentFilter`, `currentSearchQuery`, `currentLanguage` y `currentTargetRole`.
