# Spec 005 — Incorporación de Landing Page NovaPrint con Enlace en Vivo

Estado: implementada

## Contexto y objetivo
El perfil de **Andrés Aguiar Mármol** en el rol actual **"Desarrollador de Software Independiente & Arquitectura Cloud"** (2025 – Presente) y su catálogo de **Casos de Éxito** documentan las aplicaciones en producción activa.

El objetivo de esta especificación es incorporar **Landing Page NovaPrint** (sitio web comercial en producción para NovaPrint SpA, desplegado en GitHub Pages) junto con su enlace directo de acceso (`https://andresaguiarmarmol.github.io/landing-page-novaprint/`), garantizando compatibilidad completa con el motor de búsqueda en tiempo real (`search.js`), la exportación JSON para ATS y la impresión en PDF (`@media print`).

---

## Requisitos funcionales (EARS)

### RF-1: Trayectoria Laboral con Enlace Clicable
- **RF-1.1:** EL SISTEMA incorporará el logro **Landing Page NovaPrint** en `PROFILE_DATA.experience[0].highlights` (*Desarrollador de Software Independiente & Arquitectura Cloud*) con el enlace `https://andresaguiarmarmol.github.io/landing-page-novaprint/`.
- **RF-1.2:** EL SISTEMA soportará en `experience[].highlights` tanto cadenas de texto (`string`) como objetos estructurados `{ text, url, urlLabel }`, renderizando un botón/badge compacto clicable (`target="_blank" rel="noopener noreferrer"`) que abre el sitio en una nueva pestaña.
- **RF-1.3:** CUANDO se exporta el perfil en el modal JSON ATS (`openJsonModal`), EL SISTEMA normalizará los logros estructurados a cadenas de texto limpias (incluyendo la URL), sin exponer HTML ni objetos crudos.

### RF-2: Caso de Estudio en Vitrina de Proyectos
- **RF-2.1:** EL SISTEMA añadirá `proj-landing-novaprint` en `PROFILE_DATA.projects` (categoría `web`, actualizando el total a 18 casos y `web` a 6) con formato STAR completo y la propiedad `liveUrl`.
- **RF-2.2:** CUANDO un proyecto incluya `liveUrl`, EL SISTEMA mostrará un botón directo **"Ver sitio en vivo"** (`target="_blank" rel="noopener noreferrer"`) tanto en su tarjeta de proyecto como dentro de su modal STAR.

### RF-3: Compatibilidad con Búsqueda en Tiempo Real (`search.js`)
- **RF-3.1:** CUANDO el usuario busque términos como `"NovaPrint"`, `"Landing"` o `"Lightbox"` en la pestaña **Buscar**, EL SISTEMA evaluará y resaltará con `<mark>` únicamente el campo `text` de los logros estructurados, preservando intacta la propiedad `url` para evitar enlaces corruptos.

### RF-4: Integridad en Impresión (`@media print`)
- **RF-4.1:** CUANDO el usuario imprima o guarde el CV en PDF, EL SISTEMA mostrará el texto del logro y su enlace de forma legible y limpia.

---

## Requisitos no funcionales
- **RNF-1 (Seguridad):** Validación del esquema `https://` y uso obligatorio de `target="_blank" rel="noopener noreferrer"`.
- **RNF-2 (Pruebas Unitarias):** Cobertura en `tests/search.test.js` verificando búsqueda y preservación de `url`, pasando al 100% con `node --test`.
- **RNF-3 (Cero Regresiones):** Sintaxis limpia (`node -c`) y compatibilidad total con `file://` y GitHub Pages.
