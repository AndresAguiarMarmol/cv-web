/**
 * Módulo de Navegación Exclusiva por Pestañas (Spec 004)
 * Controla el estado de vistas SPA asegurando que al iniciar solo se muestre
 * la pantalla de inicio (#hero) y las demás secciones únicamente al ser seleccionadas.
 *
 * Soporta ejecución dual: Navegador (window.TabsModule) y Node.js (CommonJS / node --test)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TabsModule = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PESTANA_INICIAL = 'hero';

  const PESTANAS_VALIDAS = Object.freeze([
    'hero',
    'resumen',
    'pilares',
    'proyectos',
    'skills',
    'trayectoria',
    'certificaciones',
    'buscar',
    'contacto'
  ]);

  const SECCIONES_PANEL = Object.freeze([
    'hero',
    'resumen',
    'pilares',
    'search-section',
    'proyectos',
    'skills',
    'trayectoria',
    'certificaciones',
    'aptitudes',
    'contacto'
  ]);

  const ALIAS_PESTANAS = Object.freeze({
    '': PESTANA_INICIAL,
    inicio: 'hero',
    home: 'hero',
    'search-section': 'buscar',
    search: 'buscar',
    aptitudes: 'certificaciones'
  });

  /**
   * Comprueba si un identificador corresponde a una pestaña válida.
   * @param {string} tabId
   * @returns {boolean}
   */
  function esPestanaValida(tabId) {
    if (typeof tabId !== 'string') return false;
    return PESTANAS_VALIDAS.includes(tabId);
  }

  /**
   * Normaliza una entrada (p. ej. hash "#proyectos" o alias) a una pestaña válida.
   * Si no es válida, recurre a la pestaña inicial ('hero').
   * @param {string|null|undefined} entrada
   * @returns {string}
   */
  function normalizarPestana(entrada) {
    if (typeof entrada !== 'string') return PESTANA_INICIAL;
    const limpio = entrada.trim().replace(/^#/, '').toLowerCase();
    if (esPestanaValida(limpio)) return limpio;
    if (Object.prototype.hasOwnProperty.call(ALIAS_PESTANAS, limpio)) {
      return ALIAS_PESTANAS[limpio];
    }
    return PESTANA_INICIAL;
  }

  /**
   * Devuelve el listado exacto de IDs de <section> que deben estar visibles
   * para la pestaña solicitada y el estado de búsqueda actual.
   * @param {string} tabId
   * @param {{ activo?: boolean, tieneProyectos?: boolean, tieneSkills?: boolean, tieneExperiencia?: boolean }} [contextoBusqueda]
   * @returns {string[]}
   */
  function obtenerSeccionesVisibles(tabId, contextoBusqueda) {
    const pestana = normalizarPestana(tabId);

    if (pestana === 'certificaciones') {
      return ['certificaciones', 'aptitudes'];
    }

    if (pestana === 'buscar') {
      const visibles = ['search-section'];
      if (contextoBusqueda && contextoBusqueda.activo) {
        if (contextoBusqueda.tieneProyectos) visibles.push('proyectos');
        if (contextoBusqueda.tieneSkills) visibles.push('skills');
        if (contextoBusqueda.tieneExperiencia) visibles.push('trayectoria');
      }
      return visibles;
    }

    return [pestana];
  }

  return {
    PESTANA_INICIAL,
    PESTANAS_VALIDAS,
    SECCIONES_PANEL,
    esPestanaValida,
    normalizarPestana,
    obtenerSeccionesVisibles
  };
});
