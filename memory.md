# memory.md — Memoria del proyecto (CV Web)

Registro de todo lo que debe preservarse entre sesiones de trabajo: arquitectura de datos, decisiones técnicas tomadas e historial de cambios.
**Los agentes deben leer este archivo antes de empezar y actualizarlo al terminar cada tarea** (ver `AGENTS.md`).

---

## 1. Estructura de datos y persistencia

### A. Persistencia en `localStorage`
- **Clave:** `theme`
  - **Valores posibles:** `"dark"` | `"light"`
  - **Comportamiento:** Si no existe la clave, se detecta automáticamente la preferencia del sistema (`window.matchMedia('(prefers-color-scheme: dark)')`). Al pulsar el botón de alternancia, se almacena la selección para futuras visitas.
- **Clave:** `cv-web-lang`
  - **Valores posibles:** `"es"` | `"en"`
  - **Comportamiento:** Si no existe la clave guardada, se evalúa `navigator.language`; si comienza por `"en"` se selecciona `"en"`, en cualquier otro caso recurre a `"es"`. Al pulsar el selector de idioma `#lang-toggle` / `#lang-toggle-mobile`, se almacena la selección para futuras visitas con tolerancia a modo incógnito.

### B. Fuente única de datos (`PROFILE_DATA` en Cloud Firestore + respaldo local)
Toda la información del profesional está almacenada en **Cloud Firestore** (`cv-web-andres-aguiar`, región `southamerica-west1`, edición `STANDARD`) en el documento público de solo lectura **`/cv_profile/main`**, con respaldo local/offline sincronizado en `assets/js/data.js` bajo el objeto global `PROFILE_DATA` (y script de migración `scripts/migrate-to-firestore.mjs`):

| Sección en `PROFILE_DATA` | Tipo de dato | Descripción |
| :--- | :--- | :--- |
| `personal` | Objeto | Nombre ("Andrés Aguiar Mármol"), títulos ("Licenciado en Informática"), resumen, ubicación, disponibilidad, email, teléfono, links, métricas de impacto y sub-objeto `targetProfiles` con los 3 perfiles objetivos adaptativos de la skill `cv-andres-aguiar` (`soporte`, `gerencia`, `developer`). |
| `executivePitch` | Objeto | Resumen ejecutivo en 30 segundos con 3 pilares estratégicos (13 años en Jefatura de Soporte ALCASA, 40 años operaciones y gobernanza TI / 10 años comercial, 1° lugar UCLA y software moderno en producción activa). |
| `brandTechnologies` | Array de objetos | Tecnologías destacadas con paleta cromática de marca, íconos y categorías (Soporte & ITIL, Firebase Firestore/Auth/Hosting, Google Cloud & Cloud Run, Web Crypto AES-256, ERP Textil, Redes, Python 3.13, SQL Server, JS, etc.). |
| `corePillars` | Array de objetos | Los 4 pilares de especialización con ícono, título y descripción (Jefatura de Soporte, Gobernanza TI & ERP, Desarrollo Web Crypto & Cloud, Software Deportivo). |
| `technicalSkills` | Objeto de arrays | Habilidades agrupadas en categorías de alta fidelidad técnica (Liderazgo & Soporte ITIL/SLAs, Ciberseguridad & Web Crypto, ERPs & Gestión Comercial, Software Deportivo & Biomecánica, Infraestructura & Redes, Programación Cloud & Core). |
| `projects` | Array de objetos | 18 casos de estudio en formato STAR con categorías de filtro (`gestion`, `sports`, `web`, `leadership`, `dev`), badges visuales, impacto medible, soporte opcional de `liveUrl`, resumen y modal detallado. |
| `experience` | Array de objetos | Trayectoria laboral cronológica completa (`highlights` soporta `string` y objetos estructurados `{ text, url, urlLabel }` compatibles con búsqueda y JSON ATS): Proyectos Independientes Cloud y ERPs (2025–Presente), Jefatura de Soporte CVG ALCASA (2012–2025 | Ficha 10.752), Mini Market Don Andrés (2014–2024), Criptoactivos (2018–2023) y Analista/Programador II CVG ALCASA (1985–2012). |
| `educationAndCerts` | Objeto | Título académico de Licenciado en Informática (UCLA, 1° en Promoción, Promedio: 3.66/4.00) y certificaciones oficiales (Inmersión IA en la Práctica Daxus Latam, Iniciación IA MoureDev/BIG school, Semana IA Hashtag, Python PUC Nota 6,6, etc.). |

---

## 2. Decisiones vigentes

Decisiones ya tomadas que deben respetarse salvo indicación explícita del usuario:

- **Sin paso de compilación:** El proyecto no utiliza `npm build`, `webpack`, `vite` ni bundlers. Debe funcionar directamente abriendo `index.html` con doble clic (`file://`) o mediante un servidor estático rápido (`python -m http.server`, `npx serve`).
- **Tailwind CSS vía CDN:** La configuración de temas, tipografías y colores corporativos (paleta `brand`) reside en el `<script>` de configuración de Tailwind en el `<head>` de `index.html`.
- **Modo oscuro por clase:** Se usa la clase `dark` en el elemento `<html>`, controlada por `assets/js/main.js` y estilizada mediante clases utilitarias de Tailwind y variables CSS en `assets/css/custom.css`.
- **Separación de datos y lógica:** No añadir textos personales ni proyectos estáticos directamente en `index.html`. Toda nueva entrada debe incorporarse en `assets/js/data.js` para que `assets/js/main.js` la renderice de forma consistente.
- **Modales nativos:** Los modales de detalle de proyectos STAR y opciones de exportación utilizan la etiqueta nativa `<dialog>`, aprovechando `showModal()` y `close()` con soporte nativo de backdrop y tecla Escape.
- **Adaptación Dinámica por Cargo Objetivo (skill `cv-andres-aguiar`):** El Hero cuenta con un selector de rol (`soporte` [Prioridad 1], `gerencia` [Prioridad 2], `developer` [Prioridad 3]) que adapta titulares, resúmenes ejecutivos y permite exportar/copiar el esquema JSON oficial para plataformas ATS y postulaciones a través del `<dialog id="json-modal">`.
- **Optimización de impresión (`@media print`):** La descarga del CV en PDF aprovecha las capacidades de impresión del navegador (`Ctrl + P` o botón interactivo), ocultando la navegación, controles interactivos, selector de roles y fondos oscuros mediante estilos de impresión dedicados en `assets/css/custom.css`.
- **Iconos:** Se emplea la biblioteca Lucide Icons cargada vía CDN y renderizada mediante `window.lucide.createIcons()`.
- **Buscador y normalización de texto:** Las funciones de búsqueda residen en `assets/js/search.js` como funciones puras sin dependencias externas, con tolerancia a acentos y mayúsculas, y exportación condicional para ejecución en `node --test`.
- **Internacionalización de interfaz (UI Chrome):** El catálogo bilingüe y funciones puras de i18n residen en `assets/js/i18n.js` con paridad estricta de claves. Solo se traduce el UI Chrome (navegación, botones, buscador, etiquetas de sección, accesibilidad y toasts), preservando el cuerpo técnico en español original por acuerdo explícito para no desvirtuar los logros y métricas STAR.
- **Integridad de impresión:** Las reglas en `assets/css/custom.css` aseguran que al imprimir o guardar en PDF (Ctrl + P), todas las secciones del CV (`main > section[data-tab-panel]:not(#search-section)`) y los elementos filtrados temporalmente permanezcan siempre visibles (`display: block !important`) para generar un currículum completo, complementado por los listeners `beforeprint` / `afterprint` en `main.js`.
- **Navegación exclusiva por pestañas (Inicio aislado — Spec 004):** La aplicación funciona como SPA por vistas controlada por `assets/js/tabs.js` (`window.TabsModule`) y orquestada en `assets/js/main.js`. Al iniciar, muestra únicamente la pantalla de **Inicio** (`#hero`) ocultando con el atributo nativo `hidden` el resto de paneles para impedir el scroll vertical hacia otras secciones. Cada opción de navegación (`hero`, `resumen`, `pilares`, `proyectos`, `skills`, `trayectoria`, `certificaciones`, `buscar`, `contacto`) activa exclusivamente su vista con indicador accesible `aria-current="page"` (subrayado/borde WCAG 1.4.1 compatible con `forced-colors`). La pestaña **Formación** (`certificaciones`) agrupa `#certificaciones` y `#aptitudes`; la pestaña **Buscar** (`buscar`) muestra `#search-section` y despliega debajo solo las secciones coincidentes cuando hay búsqueda activa. Soporta historial del navegador (`pushState`/`popstate`).
- **Infraestructura Firebase (Cloud Firestore + Firebase Hosting — Spec 007):**
  - **Proyecto dedicado:** `cv-web-andres-aguiar` (Hosting oficial: `https://cv-web-andres-aguiar.web.app`).
  - **Base de datos:** Cloud Firestore `(default)`, edición `STANDARD`, región `southamerica-west1` (Santiago, Chile). Documento singleton `/cv_profile/main`.
  - **Seguridad (`firestore.rules`):** Lectura pública (`allow get: if true`) restringida exclusivamente a `/cv_profile/main`; enumeración de colección (`list`) y escrituras desde clientes (`create`, `update`, `delete`) bloqueadas (`403`), con denegación global por defecto.
  - **Carga sin compilación y resiliencia offline:** `assets/js/firebase-data.js` consulta Firestore vía REST API v1 y rehidrata `PROFILE_DATA` preservando el estado interactivo activo; si el cliente está sin red o en `file://`, conserva el respaldo local `assets/js/data.js` sin degradación.
  - **Despliegue limpio:** `firebase.json` excluye `.git`, `.agents`, `.firebase`, `docs`, `specs`, `tests`, `scripts`, `*.md` y `*.txt` para servir únicamente `index.html` y `assets/**`.

---

## 3. Historial de cambios

Añadir una entrada nueva arriba del todo por cada tarea terminada.

### 2026-12-10 — Implementación Spec 008: Regeneración del CV con Evoluciones Recientes de Apps y Enlaces Firebase
- Ejecutada bajo metodología **SDD** en `specs/008-regeneracion-cv-firebase-links/` (`spec.md`, `plan.md`, `tasks.md`), conservando los **18 proyectos actuales** sin agregar proyectos fuera del alcance.
- Regenerados [assets/js/data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/data.js), [assets/js/i18n.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/i18n.js) (paridad estricta ES/EN), [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) (chip rápido `Firebase`), [.agents/skills/sdd/SKILL.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.agents/skills/sdd/SKILL.md) y [tests/search.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/search.test.js) con las evoluciones reales verificadas:
  - **Firebase Hosting (HTTP 200):** **Curriculum Vitae Web** (`https://cv-web-andres-aguiar.web.app/`) y **Halterofilia Pro Cloud V3.26.10** (`https://halterofilia-pro-cloud.web.app/`, migrado desde GitHub Pages hacia Firebase Hosting).
  - **Apps conectadas a Firebase Cloud Firestore / Google Cloud Run (HTTP 200 en GitHub Pages):** **Ventas NovaPrint** (`https://andresaguiarmarmol.github.io/ventas-novaprint/`, Firestore 10 colecciones + Plan Contable + MercadoPago), **Landing Page NovaPrint** (`https://andresaguiarmarmol.github.io/landing-page-novaprint/`, Firestore `onSnapshot` + Auth + AST/RC4), **Contabilidad Personal** (`https://andresaguiarmarmol.github.io/contabilidad-personal/`, Firestore/Auth multi-usuario UID + Face ID/WebAuthn + BTC 8 decimales + 344 tests TDD; retiradas menciones obsoletas a Supabase), **Bóveda Digital** (`https://andresaguiarmarmol.github.io/boveda-digital/`, Cloud Run bidireccional PC↔Celular + OTP + tombstones) y **Momentos Cookie** (`https://andresaguiarmarmol.github.io/momentos-cookie/`).
- Sincronizado el nuevo `PROFILE_DATA` a Cloud Firestore (`/cv_profile/main`) mediante `node scripts/migrate-to-firestore.mjs` y redesplegado Firebase Hosting (`https://cv-web-andres-aguiar.web.app`).
- Suite completa pasando al 100% (**29/29 tests en verde** con `node --test`).

### 2026-12-10 — Implementación Spec 007: Migración de Datos y App a Firebase (Cloud Firestore + Firebase Hosting)
- Planificada y ejecutada bajo metodología **SDD** en `specs/007-migracion-firebase/` (`spec.md`, `plan.md`, `tasks.md`) manteniendo intacto el 100% del funcionamiento, diseño, pestañas, buscador, i18n, temas, modales e impresión PDF.
- Creado proyecto Firebase **`cv-web-andres-aguiar`**, registrada su Web App (`1:177587000365:web:198fe9a0c23a1f7cbe54a4`) y aprovisionada la base de datos Cloud Firestore `(default)` en **`southamerica-west1`** (Santiago, Chile, edición `STANDARD`).
- Generadas y desplegadas las reglas de seguridad [firestore.rules](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/firestore.rules) mediante el subagente `firestore-rules-author` (verificadas en vivo: `GET /cv_profile/main` → `200`, `LIST /cv_profile` → `403`, `PATCH /cv_profile/main` → `403`).
- Creados [assets/js/firebase-config.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/firebase-config.js), [assets/js/firebase-data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/firebase-data.js), [scripts/migrate-to-firestore.mjs](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/scripts/migrate-to-firestore.mjs), [tests/firebase-data.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/firebase-data.test.js), [firebase.json](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/firebase.json), [.firebaserc](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.firebaserc), [firestore.indexes.json](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/firestore.indexes.json) y [.gitignore](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.gitignore).
- Integración mínima en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) y [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) (`hydrateFromFirestore()`) con fallback transparente a `assets/js/data.js`.
- Migrado `PROFILE_DATA` completo a `/cv_profile/main` (18 proyectos, 5 experiencias, 10 certificaciones) y desplegada la app en **Firebase Hosting**: `https://cv-web-andres-aguiar.web.app` (HTTP 200, solo 19 archivos públicos servidos).
- Actualizado [AGENTS.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/AGENTS.md) y validada la suite completa con **29/29 tests en verde** (`node --test`).

### 2026-12-01 — Implementación Spec 006: Enlaces de Acceso en Vivo (Bóveda Digital, Halterofilia Pro y Contabilidad Personal)
- Ejecutada bajo metodología **SDD** en `specs/006-enlaces-apps-en-vivo/` (`spec.md`, `plan.md`, `tasks.md`).
- Incorporados los enlaces verificados (HTTP 200 en GitHub Pages) tanto en **Casos de Éxito** (`liveUrl` en tarjetas y modales STAR) como en **Trayectoria** (`experience[0].highlights`, *"Desarrollador de Software Independiente & Arquitectura Cloud"*) en [assets/js/data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/data.js):
  1. **Bóveda Digital:** `https://andresaguiarmarmol.github.io/boveda-digital/`
  2. **Contabilidad Personal:** `https://andresaguiarmarmol.github.io/contabilidad-personal/`
  3. **Halterofilia Pro:** `https://andresaguiarmarmol.github.io/halterofilia-app/` *(añadida también su viñeta propia en Trayectoria)*.
- Actualizada [.agents/skills/sdd/SKILL.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.agents/skills/sdd/SKILL.md) y ampliada la suite [tests/search.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/search.test.js) verificando preservación de las 3 URLs ante búsquedas con y sin tildes (**23/23 tests en verde**).

### 2026-12-01 — Implementación Spec 005: Incorporación de Landing Page NovaPrint con Enlace en Vivo
- Ejecutada bajo metodología **SDD** en `specs/005-landing-page-novaprint/` (`spec.md`, `plan.md`, `tasks.md`).
- Incorporado **Landing Page NovaPrint** con enlace directo `https://andresaguiarmarmol.github.io/landing-page-novaprint/`:
  - En `PROFILE_DATA.experience[0].highlights` (*Desarrollador de Software Independiente & Arquitectura Cloud*) como logro estructurado `{ text, url, urlLabel }`.
  - En `PROFILE_DATA.projects` como caso STAR #18 (`proj-landing-novaprint`, categoría `web`, actualizando filtros a 18 totales y 6 en `Web, Cloud & Apps`) con propiedad `liveUrl`.
- Actualizado [assets/js/search.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/search.js) (`filtrarExperiencia`) para soportar logros en formato `string` y `{ text, url, urlLabel }`, resaltando solo `text` y preservando intacta la `url`, validado con nuevo test en [tests/search.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/search.test.js).
- Actualizados [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) e [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) para renderizar botones clicables *"Ver sitio en vivo"* (`target="_blank" rel="noopener noreferrer"`, URL visible en `@media print`) en Trayectoria, tarjetas de proyectos y modal STAR, además de normalizar logros con URL a texto plano en el exportador JSON ATS.
- Actualizada [.agents/skills/sdd/SKILL.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.agents/skills/sdd/SKILL.md).
- Validación sintáctica (`node -c`) limpia y **22/22 tests en verde** (`node --test`).

### 2026-12-01 — Implementación Spec 004: Navegación Exclusiva por Pestañas (Inicio Aislado)
- Planificada y ejecutada bajo metodología **SDD** en `specs/004-navegacion-por-pestanas/` (`spec.md`, `plan.md`, `tasks.md`).
- Creado módulo puro [assets/js/tabs.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/tabs.js) (`TabsModule`) y suite unitaria [tests/tabs.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/tabs.test.js) (7 nuevos tests).
- Actualizado [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) para que al iniciar se muestre exclusivamente la pantalla de **Inicio** (`#hero`), ocultando inicialmente el resto de secciones con el atributo nativo `hidden` (`data-tab-panel`) e impidiendo el acceso vertical hacia abajo a otras pestañas. Incorporadas las opciones **Inicio** y **Buscar** en escritorio y menú móvil, y enlazados logotipo, CTA *"Ver Casos de Éxito"*, footer y FAB mediante `data-tab`.
- Actualizado [assets/css/custom.css](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/css/custom.css) con indicador semántico `[aria-current="page"]` (subrayado/borde accesible WCAG 1.4.1 y soporte `forced-colors`), transición sutil `.tab-panel-enter` respetando `prefers-reduced-motion`, y reglas `@media print` que garantizan la impresión íntegra del CV desde cualquier pestaña.
- Actualizado [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) reemplazando el `IntersectionObserver` por `initTabs()`, `setActiveTab()`, `applyTabVisibility()`, soporte de historial (`popstate`), agrupación de **Formación + Aptitudes** bajo `certificaciones`, resultados dinámicos bajo la pestaña **Buscar** y respaldo `beforeprint`/`afterprint`.
- Actualizado [assets/js/i18n.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/i18n.js) con la clave `nav_search` (`Buscar` / `Search`) en estricta paridad ES/EN, y actualizado [AGENTS.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/AGENTS.md).
- Validación sintáctica (`node -c`) limpia y suite completa pasando al 100% (**21/21 tests en verde** con `node --test`).

### 2026-11-28 — Incorporación de Certificación: Inmersión Inteligencia Artificial en la Práctica (Daxus Latam)
- Incorporada la nueva certificación oficial de 8 horas emitida el 28 de noviembre de 2026 por **Daxus Latam** (Instructora y Fundadora: Zaira Hurtado) en [assets/js/data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/data.js):
  - Nombre: "Inmersión Inteligencia Artificial en la Práctica"
  - Emisor: Daxus Latam (Zaira Hurtado, Instructora y Fundadora)
  - Badge: "Certificado de Participación (8h)"
  - Fecha: 2026 (28/11/2026)
  - Archivo anexo: `assets/docs/certificado-inmersion-ia-practica-daxus.pdf` (copiado desde Descargas)
  - Credencial: `Daxus Latam - Inmersión IA`
- Validada la descarga e inspección directa en PDF desde la sección "Formación & Certificaciones" de la interfaz web.
- Suite de pruebas ejecutada con 14/14 tests pasando en verde (`node --test`).

### 2026-11-12 — Implementación Spec 003: Incorporación de Desarrollos (Contabilidad Personal, Aprendiendo a Leer y CV Web)
- Ejecutada con metodología Spec-Driven Development (SDD) con especificación formal, plan técnico y desglose de tareas en `specs/003-incorporar-desarrollos/`:
  1. **Contabilidad Personal (`proj-contabilidad-personal`):** PWA de finanzas familiares con conciliación multicuenta (bancos, tarjetas, efectivo, billeteras), cálculo de patrimonio neto en tiempo real, presupuestos mensuales por categoría con semáforo tricolor (≤75%, >75%, >100%), metas de ahorro acumulativas y persistencia híbrida (LocalStorage resiliente + PostgreSQL en Supabase).
  2. **Aprendiendo a Leer (`proj-aprendiendo-a-leer`):** Web interactiva de alfabetización infantil orientada a la gamificación del hábito lector con diccionario fonético autónomo de 27 letras (A-Z y Ñ), control de rachas de días seguidos con fuego (🔥) evaluando fechas locales estrictas, interfaz táctil ergonómica para niños (≥44px) y lecciones con validación de cero error.
  3. **Curriculum Vitae & Portfolio Web (`proj-cv-web-andres`):** Plataforma web profesional desarrollada bajo arquitectura modular SDD, 14/14 pruebas unitarias nativas (`node --test`), motor de búsqueda textual con normalización diacrítica, soporte bilingüe dual (ES/EN) con paridad estricta, selector de rol adaptativo (Soporte, Gerencia, Developer) y exportador JSON ATS.
- Actualizado [assets/js/data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/data.js) con los 3 proyectos completos en formato STAR, actualizando los conteos en `filterCategories` a 17 proyectos totales (5 Gestión & ERP, 5 Web, Cloud & Apps, 2 Software Deportivo, 3 Soporte & Operaciones, 2 Python & Sistemas Core), `personal.summary`, `targetProfiles.developer`, `targetProfiles.gerencia`, `executivePitch` y competencias técnicas (`technicalSkills` en EdTech, Finanzas Personales y Arquitectura SDD).
- Actualizado [assets/js/i18n.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/i18n.js) con paridad estricta de claves entre español e inglés (`es` / `en`) y actualización de `hero_summary` y categorías.
- Incorporados en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) nuevos chips de búsqueda rápida para "Contabilidad Personal", "Aprendiendo a Leer" y "Metodología SDD".
- Actualizada la base de conocimiento de la skill máster [.agents/skills/sdd/SKILL.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.agents/skills/sdd/SKILL.md) con los nuevos hitos y proyectos.
- Validación sintáctica con `node -c` y suite de pruebas pasando al 100% (14/14 tests en verde) con `node --test`.


### 2026-11-03 — Incorporación de 5 Desarrollos de Software Clave
- Incorporados 5 desarrollos en [assets/js/data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/data.js) con metodología STAR, métricas de impacto comprobables y badges de arquitectura visual:
  1. **Bóveda Digital:** Wallet securizada de documentos con arquitectura Zero-Knowledge, cifrado AES-256-GCM y derivación PBKDF2 (100k iteraciones HMAC-SHA256) sobre IndexedDB.
  2. **Gimnasio Pro:** Sistema de monitoreo biomecánico y fuerza con catálogo de 12 movimientos canónicos, cálculo de tonelaje, conversión dinámica KG/LBS y licenciamiento offline mediante firma SHA-256.
  3. **Administración del Dojo de Karate (Municipalidad de La Reina - Santiago):** SPA de tesorería y gestión deportiva con cobranza programada automática (Día 3 a la 01:00 AM), semáforo de mensualidades, segregación bancaria al Fondo de Reserva (10%) y control de becas municipales.
  4. **Momentos Cookie:** PWA offline de control de pedidos para taller de repostería con semáforo de producción en 4 niveles de prioridad, combos especiales y mensajería WhatsApp.
  5. **Ventas NovaPrint:** Suite ERP textil y cotizador técnico con reglas de compatibilidad DTF/Sublimación, cálculo de IVA chileno (19% D.L. 825) y delivery, enlace Prenda-Color-Talla y emisión de tickets térmicos.
- Actualizados los filtros interactivos (`filterCategories`) agregando `gestion` (Gestión & ERP) y `sports` (Software Deportivo) totalizando 14 proyectos en vitrina.
- Añadidos chips de sugerencia rápida en la barra de búsqueda en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) para Bóveda Digital, NovaPrint, Karate La Reina, Gimnasio Pro y Momentos Cookie.
- Actualizada la skill máster [.agents/skills/sdd/SKILL.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/.agents/skills/sdd/SKILL.md) y catálogo bilingüe en [assets/js/i18n.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/i18n.js).
- 14/14 tests pasando en verde con `node --test`.

### 2026-11-03 — Regeneración de la App con la skill cv-andres-aguiar
- Sincronizados y regenerados los datos maestros en [assets/js/data.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/data.js) según la skill `cv-andres-aguiar`:
  - Nombre completo: Andrés Aguiar Mármol.
  - Título y formación formal: Licenciado en Informática (UCLA, 1° de su Promoción, Promedio 3.66/4.00).
  - Hitos laborales: CVG ALCASA (Septiembre 1985 – Diciembre 2025 | Ficha 10.752; Jefe de División de Soporte Técnico 2012–2025 y Analista / Programador II 1985–2012), Mini Market Don Andrés (2014–2024), Proyectos Independientes Cloud & Python (2025–Presente) e Infraestructura Cripto (2018–2023).
  - Habilidades técnicas estructuradas en 5 categorías (Liderazgo & Soporte ITIL/SLAs, Infraestructura & Redes, Programación & Cloud APIs / OAuth 2.0 / Drive v3 / OCR, Desarrollo Web & PWAs, y Sistemas Core/ERP).
- Incorporado en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) y [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) el **Selector Adaptativo según Cargo Objetivo** en el Hero (Jefatura de Soporte, Gerencia TI, Desarrollador Senior) y el modal nativo `<dialog id="json-modal">` para visualizar y copiar el esquema JSON exportable estructurado para ATS.
- Actualizado el catálogo bilingüe en [assets/js/i18n.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/i18n.js) con paridad estricta para nuevas claves y filtros.
- Restaurado el botón `#theme-toggle-mobile` en el menú móvil y optimizadas las reglas de impresión en [assets/css/custom.css](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/css/custom.css).
- 14/14 tests pasando en verde con `node --test`.

### 2026-10-16 — Corrección: Restauración de h2#modal-title y robustez en modal STAR
- Detectado que al pulsar el botón "Ver caso completo STAR" no se abría el diálogo debido a la omisión accidental del elemento `<h2 id="modal-title">` en `index.html`.
- Restaurado `<h2 id="modal-title">` en el `<dialog id="project-modal">` de [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html).
- Añadidas comprobaciones defensivas con `null-check` para cada elemento en la función `window.openProjectModal()` en [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) para evitar excepciones runtime no controladas.
- 14/14 tests pasando en verde.

### 2026-10-16 — Implementación completa: Selector de Idioma Bilingüe ES/EN (Spec 002)
- **T1 completada:** Creado [assets/js/i18n.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/i18n.js) con catálogo bilingüe (ES / EN) y funciones puras (`esIdiomaValido`, `resolverIdiomaInicial`, `obtenerTraduccion`, `obtenerDiccionario`) con dual export UMD/CommonJS. Suite de pruebas [tests/i18n.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/i18n.test.js) con 6/6 tests pasando (paridad exacta de claves).
- **T2 completada:** Incorporados en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) los botones `#lang-toggle` (navbar escritorio) y `#lang-toggle-mobile` (menú móvil) junto a los controles de tema. Etiquetados los elementos traducibles de la interfaz mediante atributos declarativos (`data-i18n`, `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-aria-label`).
- **T3 completada:** Implementada en [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) la orquestación dinámica (`initLanguage`, `setLanguage`), actualización del atributo `<html lang="...">`, persistencia en `localStorage` bajo `cv-web-lang`, adaptación de filtros de proyectos y notificaciones flotantes (toasts) según idioma activo.
- **T4 completada:** Verificación al 100% de la suite combinada de pruebas (14/14 tests pasando en `tests/search.test.js` y `tests/i18n.test.js`), validación de sintaxis con `node -c`, tolerancia a modo incógnito y actualización de especificación a `implementada`.

### 2026-10-16 — Refinamiento visual e identidad de ingeniería (frontend-design)
- Aplicados los principios de la skill `frontend-design` para dotar al portfolio de una estética arquitectónica y técnica ("The Systems Architect"):
  - Reemplazados los rótulos genéricos en mayúsculas forzadas (`UPPERCASE TRACKING-WIDEST`) por indicadores semánticos `.section-tag` sobrios con iconos y caja baja equilibrada.
  - Rediseñado el titular principal del Hero eliminando clips de degradado múltiples para una lectura ejecutiva más rotunda y sólida.
  - Refinadas las tarjetas de métricas del Hero con presentación tabular de alta precisión técnica.
  - Refinado el bloque del Elevator Pitch y las tarjetas de proyectos STAR, con bloques destacados de "Resultado comprobable" y botones táctiles sutiles.
  - Reestructurado el sistema de variables CSS en [assets/css/custom.css](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/css/custom.css) con elevaciones limpias, contraste descansado y paleta técnica abisal en modo oscuro.
  - 8/8 tests unitarios pasando en verde en `node --test` y sintaxis JS 100% validada.

### 2026-10-16 — Implementación completa: Buscador y Filtros Avanzados (Spec 001)
- **T1 completada:** Creado [assets/js/search.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/search.js) con funciones puras (`normalizarTexto`, `escaparRegex`, `coincideTexto`, `resaltarCoincidencias`, `filtrarHabilidades`, `filtrarProyectos`, `filtrarExperiencia`, `calcularTotalCoincidencias`) y suite unitaria nativa [tests/search.test.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/tests/search.test.js) con 8/8 tests pasando en `node --test`.
- **T2 completada:** Maquetada en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/index.html) la sección `#search-section` accesible con input, botón de limpieza, contador dinámico y panel de cero coincidencias `#search-empty-state` con chips de sugerencias rápidas. En [assets/css/custom.css](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/css/custom.css) se definieron estilos para `<mark class="search-highlight">` (modo claro/oscuro) y reglas `@media print` para forzar la impresión íntegra del currículum.
- **T3 completada:** Implementada en [assets/js/main.js](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/assets/js/main.js) la orquestación interactiva en tiempo real (`setupSearch`, `renderTechnicalSkills`, `renderExperience`, `renderProjects`), sincronizando búsqueda textual y filtros de categoría de proyectos.
- **T4 completada:** Verificación integral de sintaxis (0 errores), suite de pruebas al 100% verde y actualización de la especificación a `implementada`.

### 2026-10-16 — Redacción de la especificación funcional (specs/001-buscador-filtros/spec.md)
- Generada la especificación [specs/001-buscador-filtros/spec.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/specs/001-buscador-filtros/spec.md) en estado `borrador` a partir de las 5 preguntas de clarificación acordadas con el usuario.
- Delimitado el QUÉ y el POR QUÉ del buscador y filtros avanzados en tiempo real (barra dedicada accesible, filtrado simultáneo en Habilidades, Proyectos y Experiencia, resaltado visual de términos, combinación acumulativa con categorías de proyectos, estado sin coincidencias con sugerencias y protección del documento impreso completo al exportar a PDF).
- Cero líneas de código de implementación modificadas en esta fase.

### 2026-10-16 — Inicialización y alineación completa de la documentación del proyecto (`/init`)
- Detectada y resuelta la discrepancia de contexto: se reemplazaron los archivos de documentación huérfanos del proyecto anterior ("Aprendiendo a Leer") por la documentación oficial y especializada de este repositorio (**CV Web & Portfolio de Andres Aguiar**).
- Actualizado [AGENTS.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/AGENTS.md) con las directrices de arquitectura, stack técnico (HTML5, Tailwind CDN, Vanilla JS, Lucide) y protocolos de prueba.
- Actualizado [docs/constitution.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/docs/constitution.md) con los 6 principios innegociables del proyecto.
- Creado [memory.md](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/CV%20Web/memory.md) con la especificación de `PROFILE_DATA`, persistencia de tema en `localStorage`, decisiones arquitectónicas vigentes y registro de cambios.
- Eliminada la skill obsoleta `local-dates` y conservadas las directrices de frontend y buenas prácticas web.
