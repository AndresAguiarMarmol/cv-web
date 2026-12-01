# Spec 006 — Enlaces de Acceso en Vivo: Bóveda Digital, Halterofilia Pro y Contabilidad Personal

Estado: implementada

## Contexto y objetivo
El portfolio y trayectoria de **Andrés Aguiar Mármol** ya cuenta con infraestructura segura para enlaces externos en vivo (`liveUrl` en `projects` y logros estructurados `{ text, url, urlLabel }` en `experience[].highlights`, introducidos en la Spec 005).

El objetivo de esta especificación es incorporar los enlaces de acceso verificados en producción (GitHub Pages, HTTP 200) para tres aplicaciones clave del autor:
1. **Bóveda Digital:** `https://andresaguiarmarmol.github.io/boveda-digital/`
2. **Halterofilia Pro:** `https://andresaguiarmarmol.github.io/halterofilia-app/`
3. **Contabilidad Personal:** `https://andresaguiarmarmol.github.io/contabilidad-personal/`

---

## Requisitos funcionales (EARS)

### RF-1: Enlaces en Casos de Éxito (`PROFILE_DATA.projects`)
- **RF-1.1:** EL SISTEMA añadirá `liveUrl` en `proj-boveda-digital`, `proj-contabilidad-personal` y `proj-halterofilia-pro`, habilitando automáticamente el botón **"Ver sitio en vivo"** en cada tarjeta y en el pie de su modal STAR.

### RF-2: Enlaces en Trayectoria Laboral (`PROFILE_DATA.experience[0].highlights`)
- **RF-2.1:** EL SISTEMA convertirá los logros de **Bóveda Digital** y **Contabilidad Personal** en `experience[0].highlights` (*Desarrollador de Software Independiente & Arquitectura Cloud*) a objetos estructurados `{ text, url, urlLabel }` con sus respectivas URLs verificadas.
- **RF-2.2:** EL SISTEMA añadirá el logro estructurado de **Halterofilia Pro** en `experience[0].highlights` con el enlace `https://andresaguiarmarmol.github.io/halterofilia-app/`.

### RF-3: Integridad con Búsqueda, JSON ATS e Impresión
- **RF-3.1:** CUANDO el usuario busque `"Bóveda"`, `"Halterofilia"` o `"Contabilidad"`, EL SISTEMA resaltará únicamente `text` preservando intactas las URLs de destino.
- **RF-3.2:** Al exportar a JSON ATS (`openJsonModal`) o imprimir (`@media print`), los enlaces se serializarán a texto limpio y legible.

---

## Requisitos no funcionales
- **RNF-1 (Seguridad):** Todos los enlaces utilizan `https://` y se abren con `target="_blank" rel="noopener noreferrer"`.
- **RNF-2 (Pruebas):** Cobertura unitaria en `tests/search.test.js` y 100% de tests en verde con `node --test`.
