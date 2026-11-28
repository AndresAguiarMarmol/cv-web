# Plan Técnico: Spec 003 — Incorporación de Desarrollos (Contabilidad Personal, Aprendiendo a Leer y CV Web)

## 1. Arquitectura y flujo de datos

```mermaid
graph TD
  DATA[assets/js/data.js <br> +3 Proyectos: Contabilidad, Aprendiendo a Leer, CV Web <br> +Totales de Categoría: 17 casos] --> MAIN[assets/js/main.js <br> Hidratación reactiva del DOM y modales STAR]
  DATA --> SEARCH[assets/js/search.js <br> Búsqueda con normalización y resaltado]
  I18N[assets/js/i18n.js <br> Traducciones y paridad ES/EN] --> MAIN
  MAIN --> HTML[index.html <br> +Chips de búsqueda sugeridos]
  SEARCH --> TESTS[tests/search.test.js <br> node --test]
  I18N --> TESTS_I18N[tests/i18n.test.js <br> node --test]
```

---

## 2. Modelado de los proyectos en `PROFILE_DATA.projects`

### A. Contabilidad Personal (`proj-contabilidad-personal`)
- **ID:** `proj-contabilidad-personal`
- **filterCategory:** `gestion`
- **title:** "Contabilidad Personal: PWA de Finanzas Familiares, Presupuestos & Patrimonio Neto"
- **category:** "PWA Finanzas & Gestión Patrimonial"
- **tag:** "Offline-First & Supabase Sync"
- **visualBadge:** "Multicuenta ➔ Patrimonio Neto ➔ Semáforo Presupuestos (≤75%, >75%, >100%) ➔ Metas Ahorro"
- **impact:** "Control del flujo de caja, monitoreo de patrimonio neto y cumplimiento de metas de ahorro 100% offline o en la nube"
- **summary:** "Aplicación web progresiva (PWA) para la gestión integral de finanzas personales y familiares sin costo de suscripción. Permite conciliar múltiples cuentas (efectivo, bancos, tarjetas de crédito, billeteras digitales), calcular el patrimonio neto en tiempo real, asignar presupuestos mensuales por categoría con semáforo de alerta temprana y definir metas de ahorro acumulativas con respaldo JSON/CSV y sincronización a PostgreSQL en Supabase."
- **problem:** "Descontrol financiero en economías familiares por dispersión de cuentas bancarias y deudas de crédito, desatención a los gastos hormiga y dependencia de aplicaciones comerciales con cobros mensuales recurrentes y riesgo de privacidad sobre datos sensibles."
- **action:** "Diseñé una PWA instalable con arquitectura offline-first; programé el cálculo dinámico de Patrimonio Neto ($Activos - Pasivos$); implementé la asignación de presupuestos mensuales con alertas visuales tricolor (Verde $\le 75\%$, Amarillo $>75\%$, Rojo $>100\%$ de sobregiro); construí el módulo de metas de ahorro con barras de progreso; y desarrollé un adaptador híbrido de persistencia con LocalStorage y sincronización opcional a Supabase PostgreSQL vía REST API."
- **techStack:** ["Progressive Web App (PWA)", "Service Worker & Manifest", "JavaScript Vanilla Modular", "Supabase (PostgreSQL)", "LocalStorage Resiliente", "Chart.js / Métricas Financieras", "Exportación JSON/CSV"]
- **results:** [
    "Cálculo automatizado de patrimonio neto consolidado y tasa de ahorro mensual.",
    "Semáforo de advertencia presupuestaria que previene el sobregiro en gastos cotidianos.",
    "Operatividad 100% offline con opción de respaldo seguro en la nube sin costo recurrente."
  ]

### B. Aprendiendo a Leer (`proj-aprendiendo-a-leer`)
- **ID:** `proj-aprendiendo-a-leer`
- **filterCategory:** `web`
- **title:** "Aprendiendo a Leer: Web Interactiva de Alfabetización Infantil & Racha de Hábitos"
- **category:** "EdTech & Software Interactivo"
- **tag:** "Gamificación & Ergonomía Infantil"
- **visualBadge:** "Diccionario 27 Letras ➔ Interacción Táctil (≥44px) ➔ Práctica sin Error ➔ Racha Fuego (🔥)"
- **impact:** "Estimulación del hábito lector temprano con gamificación positiva, cero dependencias y ejecución directa"
- **summary:** "Aplicación web de alfabetización infantil orientada a registrar sesiones de estudio, estimular la práctica lectora fonética y motivar a los niños mediante el mantenimiento de rachas de días seguidos con fuego (🔥), con ejecución nativa en navegadores de escritorio y dispositivos táctiles."
- **problem:** "Los métodos tradicionales de alfabetización en papel resultan poco estimulantes para niños pequeños y la mayoría de aplicaciones educativas comerciales requieren suscripciones, conexión permanente o interfaces complejas saturadas de publicidad invasiva."
- **action:** "Creé una aplicación frontend liviana y minimalista (HTML5, CSS3 y JavaScript puro sin librerías); programé un diccionario fonético autónomo con las 27 letras del alfabeto (A-Z y Ñ) que autocompleta al menos 5 sílabas y 5 palabras por lección; diseñé una interfaz táctil con botones adaptados a la motricidad infantil ($\ge 44\text{px}$); implementé el control de lección terminada sin error (Regla 5.1); e ideé el algoritmo de racha diaria evaluando fechas locales estrictas para evitar desfases horarios."
- **techStack:** ["HTML5 Semántico", "CSS3 Flexbox / Grid", "JavaScript Vanilla", "LocalStorage", "Ergonomía Táctil Móvil", "Gamificación Educativa", "Cero Dependencias (file://)"]
- **results:** [
    "Fomento consistente del hábito lector infantil mediante racha interactiva diaria comprobada.",
    "Práctica autónoma y lúdica de fonemas, sílabas y palabras con retroalimentación inmediata.",
    "Carga instantánea sin conexión a internet ni requerimientos de instalación o registro previo."
  ]

### C. Curriculum Vitae Andrés Aguiar (`proj-cv-web-andres`)
- **ID:** `proj-cv-web-andres`
- **filterCategory:** `web`
- **title:** "Curriculum Vitae & Portfolio Web — Andrés Aguiar Mármol"
- **category:** "Ingeniería Web & Plataforma Profesional"
- **tag:** "Arquitectura SDD & WCAG AA"
- **visualBadge:** "Metodología SDD ➔ i18n Dual ES/EN ➔ Selector de Rol Adaptativo ➔ Exportador ATS JSON"
- **impact:** "Plataforma digital interactiva de alto rendimiento con arquitectura limpia, accesibilidad universal y búsqueda instantánea"
- **summary:** "Portfolio web profesional e interactivo desarrollado bajo metodología Spec-Driven Development (SDD), con soporte bilingüe estricto (ES/EN), búsqueda textual normalizada en tiempo real, selector adaptativo de enfoque profesional (Jefatura de Soporte, Gerencia TI, Desarrollador Senior) y exportador de esquema JSON para sistemas ATS."
- **problem:** "Los currículums estáticos en PDF no permiten explorar de forma ágil cuatro décadas de trayectoria profesional multidisciplinaria, carecen de búsqueda interactiva por palabras clave y no adaptan el contenido al rol específico buscado por cada reclutador."
- **action:** "Arquitecté una Single Page Application estricta en JavaScript Vanilla y Tailwind CSS; apliqué metodología SDD con especificaciones formales, planes técnicos y suite de tests unitarios nativos (`node --test`); implementé un motor de búsqueda con normalización diacrítica y resaltado regex; diseñé el selector de roles adaptativo con cambio dinámico de propuesta de valor; y desarrollé el módulo de internacionalización dual con sincronización automática de atributos HTML."
- **techStack:** ["JavaScript ES6+ Vanilla", "Tailwind CSS", "Metodología SDD", "Node.js Test Runner", "i18n Dual Engine", "Accesibilidad WCAG AA", "Lucide Icons"]
- **results:** [
    "Tiempo de carga inferior a 1 segundo y rendimiento óptico evaluable en cualquier dispositivo.",
    "14/14 pruebas unitarias pasando al 100% sin dependencias externas de empaquetado.",
    "Exploración contextual rápida de +40 años de carrera y exportación limpia a PDF y JSON ATS."
  ]

---

## 3. Plan de ejecución por etapas

1. **Etapa 1:** Formalización de Especificaciones (SDD) en `specs/003-incorporar-desarrollos/`.
2. **Etapa 2:** Actualización de `assets/js/data.js` con los 3 proyectos, nuevo conteo en `filterCategories` (17 totales: 5 gestión, 5 web, 2 sports, 3 leadership, 2 dev), actualización de `personal.summary`, `targetProfiles.developer` y `technicalSkills`.
3. **Etapa 3:** Actualización de `assets/js/i18n.js` con las etiquetas y verificación de paridad de claves.
4. **Etapa 4:** Actualización de `index.html` (chips de búsqueda y contadores si aplica).
5. **Etapa 5:** Verificación técnica con `node -c` y `node --test`.
6. **Etapa 6:** Actualización de `memory.md` y actualización de estado en `tasks.md` / `spec.md`.

