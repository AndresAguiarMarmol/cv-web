# Spec 003 — Incorporación de Desarrollos: Contabilidad Personal, Aprendiendo a Leer y Curriculum Vitae Andrés Aguiar

Estado: implementada

## Contexto y objetivo
El perfil profesional y portfolio de **Andrés Aguiar Mármol** refleja su trayectoria de más de 40 años, aunando liderazgo directivo en soporte técnico y operaciones corporativas con la creación activa de aplicaciones web offline-first y software contemporáneo.

El objetivo de esta especificación es formalizar la incorporación integral en el portfolio y modelo de datos (`PROFILE_DATA`) de tres desarrollos emblemáticos del ecosistema de software del autor:
1. **Contabilidad Personal:** Aplicación Web Progresiva (PWA) para gestión de finanzas familiares y cálculo de patrimonio neto en tiempo real, con presupuestos mensuales (semáforo $\le 75\%$, $>75\%$, $>100\%$), metas de ahorro y sincronización híbrida (Offline LocalStorage + Supabase PostgreSQL).
2. **Aprendiendo a Leer:** Aplicación interactiva de alfabetización infantil orientada a la gamificación del hábito lector mediante cálculo de rachas diarias con fuego (🔥), diccionario fonético autónomo de las 27 letras (A-Z y Ñ) y práctica guiada con ergonomía táctil infantil ($\ge 44\text{px}$).
3. **Curriculum Vitae & Portfolio Web (Andrés Aguiar):** Plataforma web interactiva con arquitectura modular accesible WCAG AA, metodología Spec-Driven Development (SDD), selector adaptativo de rol profesional (Soporte, Gerencia, Developer), motor de búsqueda con normalización de diacríticos y soporte bilingüe estricto (ES/EN) con exportación a esquema JSON ATS.

---

## Usuarios e impacto
- **Reclutador / Headhunter:** Evalúa la capacidad técnica del candidato para construir soluciones web reales, funcionales, completas y modernas, orientadas tanto al consumidor (finanzas, educación) como a la empresa y al reclutamiento técnico.
- **Líder Técnico / Arquitecto de Software:** Valora la arquitectura limpia, la persistencia resiliente (LocalStorage / IndexedDB / Supabase), la ausencia de dependencias innecesarias (Vanilla JS), la cobertura de pruebas unitarias (`node --test`) y el rigor metodológico (SDD).
- **Usuario Final / Evaluador:** Experimenta de primera mano los proyectos mediante fichas STAR detalladas con métricas verificables, badges visuales de flujo e interacción en vivo mediante filtros y búsqueda.

---

## Definiciones
- **PWA (Progressive Web App):** Aplicación web que ofrece capacidades de instalación nativa, funcionamiento offline mediante Service Worker y manifest.
- **Formato STAR:** Estructura narrativa compuesta por Situación (Situation), Tarea (Task), Acción (Action) y Resultado (Result) que documenta cada proyecto con rigor profesional.
- **Paridad i18n:** Requisito no funcional por el cual toda clave de traducción o texto accesible presente en el catálogo en español (`es`) debe tener su contraparte exacta en inglés (`en`).
- **SDD (Spec-Driven Development):** Metodología de ingeniería de software donde toda funcionalidad se documenta formalmente mediante especificación (`spec.md`), plan técnico (`plan.md`) y desglose de tareas (`tasks.md`) antes y durante su implementación.

---

## Requisitos funcionales (EARS)

### RF-1: Incorporación en Modelo de Datos (`data.js`)
- **RF-1.1:** EL SISTEMA incorporará `proj-contabilidad-personal` en `PROFILE_DATA.projects` con categoría `gestion`, métricas de patrimonio neto, semáforo presupuestario, metas de ahorro y persistencia híbrida.
- **RF-1.2:** EL SISTEMA incorporará `proj-aprendiendo-a-leer` en `PROFILE_DATA.projects` con categoría `web`, métricas de 27 letras fonéticas, racha con fuego (🔥) y ergonomía táctil infantil.
- **RF-1.3:** EL SISTEMA incorporará `proj-cv-web-andres` en `PROFILE_DATA.projects` con categoría `web`, destacando la arquitectura accesible WCAG AA, metodología SDD, i18n dual ES/EN y exportador JSON ATS.
- **RF-1.4:** EL SISTEMA actualizará las categorías de filtro (`filterCategories`) reflejando el nuevo total de 17 proyectos (5 en Gestión & ERP, 5 en Web, Cloud & Apps, 2 en Software Deportivo, 3 en Soporte & Operaciones, 2 en Python & Sistemas Core).
- **RF-1.5:** EL SISTEMA actualizará el resumen personal (`personal.summary`), el enfoque de desarrollador (`targetProfiles.developer`), las áreas de experiencia técnica (`technicalSkills`) y los hitos de trayectoria laboral (`experience`) para integrar las competencias de finanzas personales, EdTech y arquitectura web.

### RF-2: Internacionalización y Paridad Bilingüe (`i18n.js`)
- **RF-2.1:** EL SISTEMA mantendrá paridad estricta (100% de coincidencia de claves) entre los diccionarios `es` y `en`.
- **RF-2.2:** EL SISTEMA traducirá las nuevas etiquetas de categorías y chips de búsqueda garantizando coherencia terminológica entre español e inglés.

### RF-3: Exploración y Búsqueda en Tiempo Real (`index.html`)
- **RF-3.1:** EL SISTEMA incorporará sugerencias de búsqueda rápida (chips) para "Contabilidad Personal" y "Aprendiendo a Leer" en `#search-section`.
- **RF-3.2:** EL SISTEMA garantizará que la búsqueda en vivo (`assets/js/search.js`) localice de inmediato los tres nuevos proyectos al buscar términos como "Contabilidad", "Presupuesto", "Patrimonio", "Leer", "Alfabetización", "Racha", "Curriculum", "Portfolio" o "SDD".

---

## Requisitos no funcionales
- **RNF-1 (Cero Errores de Sintaxis):** Validación limpia con `node -c` en todos los archivos JavaScript modificados.
- **RNF-2 (Suite de Tests Verde):** Ejecución exitosa del 100% de pruebas con `node --test` (sin regresiones en búsqueda ni en i18n).
- **RNF-3 (Compatibilidad y Cero Dependencias):** Funcionamiento garantizado abriendo `index.html` mediante `file://` o servidor HTTP estático.
