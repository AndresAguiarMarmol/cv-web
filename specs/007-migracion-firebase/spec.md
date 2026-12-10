# Spec 007 — Migración de Datos y App a Firebase (Cloud Firestore + Hosting)

Estado: implementada

## Contexto y objetivo
El portfolio y currículum web de **Andrés Aguiar Mármol** operaba exclusivamente con archivos estáticos y datos embebidos en `assets/js/data.js`.

El objetivo de esta especificación es migrar tanto los **datos del perfil (`PROFILE_DATA`)** a **Cloud Firestore** como el **alojamiento de la aplicación web** a **Firebase Hosting**, bajo el proyecto dedicado **`cv-web-andres-aguiar`** (región `southamerica-west1`), **manteniendo intacto el 100% del funcionamiento actual** sin modificar diseño, contenido, pestañas, buscador, idioma ES/EN, temas, modales ni impresión PDF.

---

## Requisitos funcionales (EARS)

### RF-1: Almacenamiento de Datos en Cloud Firestore
- **RF-1.1:** EL SISTEMA almacenará el objeto completo `PROFILE_DATA` en el documento `/cv_profile/main` de Cloud Firestore en el proyecto `cv-web-andres-aguiar`.
- **RF-1.2:** EL SISTEMA proveerá un script reproducible (`scripts/migrate-to-firestore.mjs`) que lea `assets/js/data.js`, suba `PROFILE_DATA` a `/cv_profile/main` y verifique la integridad de todos los bloques tras la escritura.

### RF-2: Lectura desde Cloud Firestore con Fallback Transparente
- **RF-2.1:** CUANDO la aplicación carga en el navegador, EL SISTEMA consultará `/cv_profile/main` en Cloud Firestore a través de `assets/js/firebase-data.js` y actualizará la interfaz dinámicamente con los datos remotos.
- **RF-2.2:** SI el usuario abre la app sin conexión, vía `file://` o si Cloud Firestore no responde, ENTONCES EL SISTEMA mantendrá intacto el respaldo local `assets/js/data.js` sin arrojar errores visibles ni degradar la experiencia.
- **RF-2.3:** CUANDO lleguen los datos remotos de Firestore, EL SISTEMA preservará el estado interactivo actual del usuario (pestaña activa, idioma, filtro de proyectos, rol objetivo y búsqueda).

### RF-3: Seguridad de Cloud Firestore (`firestore.rules`)
- **RF-3.1:** EL SISTEMA restringirá las reglas de seguridad de Firestore para permitir lectura pública (`allow read: if true`) **únicamente** en `/cv_profile/main`, bloqueando toda escritura desde clientes (`allow write: if false`) y denegando por defecto cualquier otra ruta.

### RF-4: Alojamiento en Firebase Hosting
- **RF-4.1:** EL SISTEMA configurará `firebase.json` y `.firebaserc` para desplegar `index.html` y `assets/**` en Firebase Hosting (`https://cv-web-andres-aguiar.web.app`), excluyendo archivos de desarrollo, pruebas, especificaciones y scripts administrativos.

---

## Requisitos no funcionales
- **RNF-1 (Cero Regresiones Funcionales):** Ningún cambio en UI, estilos, pestañas (`tabs.js`), búsqueda (`search.js`), i18n (`i18n.js`) ni impresión (`@media print`).
- **RNF-2 (Cero Compilación):** Sin bundlers; ejecución nativa en Firebase Hosting, GitHub Pages y `file://`.
- **RNF-3 (Pruebas Unitarias):** Cobertura de conversión Firestore, validación estructural y fallback en `tests/firebase-data.test.js` ejecutada con `node --test`.
