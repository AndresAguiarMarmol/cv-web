# Plan Técnico: Spec 006 — Enlaces de Acceso en Vivo (Bóveda Digital, Halterofilia Pro y Contabilidad Personal)

## 1. Enfoque de reutilización
La arquitectura implementada en la Spec 005 ya gestiona de forma genérica:
- `proj.liveUrl` en `renderProjects()` y `openProjectModal()`.
- `{ text, url, urlLabel }` en `renderExperience()`, `filtrarExperiencia()` (`search.js`) y `openJsonModal()`.

Por lo tanto, no se requieren cambios en `index.html`, `assets/css/custom.css` ni `assets/js/main.js`.

## 2. Cambios por archivo
1. **`assets/js/data.js`:**
   - Añadir `liveUrl` a `proj-boveda-digital`, `proj-contabilidad-personal` y `proj-halterofilia-pro`.
   - Actualizar `experience[0].highlights` con los enlaces estructurados de *Bóveda Digital*, *Contabilidad Personal* y *Halterofilia Pro*.
2. **`.agents/skills/sdd/SKILL.md`:** Documentar las 3 URLs activas en la sección de proyectos recientes.
3. **`tests/search.test.js`:** Verificar la preservación de las 3 URLs ante búsquedas con tildes y sin tildes (`boveda`, `contabilidad`, `halterofilia`).
4. **`memory.md`:** Registrar la actualización en la Sección 3.
