# Plan Técnico: Spec 005 — Incorporación de Landing Page NovaPrint con Enlace en Vivo

## 1. Arquitectura de datos polimórficos para logros y enlaces en vivo

```mermaid
graph TD
  DATA[assets/js/data.js <br> experience[0].highlights: string / {text, url, urlLabel} <br> projects: +proj-landing-novaprint con liveUrl] --> SEARCH[assets/js/search.js <br> filtrarExperiencia resalta solo .text preservando .url]
  DATA --> MAIN[assets/js/main.js <br> renderExperience, renderProjects, openProjectModal, openJsonModal]
  SEARCH --> TEST[tests/search.test.js <br> node --test]
  MAIN --> HTML[index.html <br> enlace liveUrl en modal STAR]
```

## 2. Detalle técnico por archivo

1. **`assets/js/search.js`:**
   - Helper interno `obtenerTextoLogro(h)` que retorna `h` si es `string` o `h.text` si es objeto.
   - En `filtrarExperiencia()`: busca sobre `obtenerTextoLogro(h)` y al mapear `highlights` devuelve `resaltarCoincidencias(h, busqueda)` para `string` o `{ ...h, text: resaltarCoincidencias(h.text, busqueda) }` para objeto, sin tocar `h.url` ni `h.urlLabel`.
2. **`tests/search.test.js`:**
   - Añadir test unitario que verifica `filtrarExperiencia` con un logro `{ text, url, urlLabel }`, confirmando coincidencia en `"NovaPrint"` / `"Landing"`, presencia de `<mark>` en `text` e inmutabilidad de `url`.
3. **`assets/js/data.js`:**
   - Añadir logro estructurado de **Landing Page NovaPrint** en `experience[0].highlights` con `url: "https://andresaguiarmarmol.github.io/landing-page-novaprint/"` y `urlLabel: "Ver sitio en vivo"`.
   - Añadir `proj-landing-novaprint` en `projects` (categoría `web`) con `liveUrl: "https://andresaguiarmarmol.github.io/landing-page-novaprint/"`.
   - Actualizar `filterCategories` (`all` a 18, `web` a 6).
4. **`assets/js/main.js` e `index.html`:**
   - `renderExperience()`: extraer `text`, `url` y `urlLabel`, renderizar badge/botón compacto clicable junto al logro (con `<span class="hidden print:inline">` para mostrar la URL en PDF).
   - `renderProjects()`: cuando `proj.liveUrl` exista y comience por `https://`, mostrar botón compacto **"Ver sitio en vivo"** junto a **"Ver caso completo STAR"**.
   - `openProjectModal()` e `index.html`: agregar enlace `#modal-live-url` en el pie del modal STAR, visible únicamente cuando `project.liveUrl` exista.
   - `openJsonModal()`: serializar cada logro de `highlights` a texto plano (`string`).
5. **`.agents/skills/sdd/SKILL.md`, `memory.md`, `AGENTS.md`:** Mantener sincronizados con el nuevo desarrollo y soporte de enlaces en logros.
