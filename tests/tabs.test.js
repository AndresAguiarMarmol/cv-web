const test = require('node:test');
const assert = require('node:assert/strict');
const {
  PESTANA_INICIAL,
  PESTANAS_VALIDAS,
  SECCIONES_PANEL,
  esPestanaValida,
  normalizarPestana,
  obtenerSeccionesVisibles
} = require('../assets/js/tabs.js');

test('PESTANA_INICIAL es "hero" y contiene solo pestañas válidas', () => {
  assert.equal(PESTANA_INICIAL, 'hero');
  assert.equal(esPestanaValida('hero'), true);
  assert.equal(esPestanaValida('proyectos'), true);
  assert.equal(esPestanaValida('buscar'), true);
  assert.equal(esPestanaValida('certificaciones'), true);
  assert.equal(esPestanaValida('inexistente'), false);
  assert.equal(esPestanaValida(''), false);
  assert.equal(esPestanaValida(null), false);
});

test('normalizarPestana: limpia hashes, soporta alias y recurre a "hero"', () => {
  assert.equal(normalizarPestana('#proyectos'), 'proyectos');
  assert.equal(normalizarPestana('  #TRAYECTORIA  '), 'trayectoria');
  assert.equal(normalizarPestana('#search-section'), 'buscar');
  assert.equal(normalizarPestana('#aptitudes'), 'certificaciones');
  assert.equal(normalizarPestana('#inicio'), 'hero');
  assert.equal(normalizarPestana(''), 'hero');
  assert.equal(normalizarPestana(null), 'hero');
  assert.equal(normalizarPestana('#seccion-falsa'), 'hero');
});

test('obtenerSeccionesVisibles: en Inicio ("hero") solo muestra la pantalla de inicio', () => {
  assert.deepEqual(obtenerSeccionesVisibles('hero'), ['hero']);
  assert.deepEqual(obtenerSeccionesVisibles(null), ['hero']);
  assert.deepEqual(obtenerSeccionesVisibles('cualquier-cosa'), ['hero']);
});

test('obtenerSeccionesVisibles: cada pestaña estándar muestra exclusivamente su propia sección', () => {
  assert.deepEqual(obtenerSeccionesVisibles('resumen'), ['resumen']);
  assert.deepEqual(obtenerSeccionesVisibles('pilares'), ['pilares']);
  assert.deepEqual(obtenerSeccionesVisibles('proyectos'), ['proyectos']);
  assert.deepEqual(obtenerSeccionesVisibles('skills'), ['skills']);
  assert.deepEqual(obtenerSeccionesVisibles('trayectoria'), ['trayectoria']);
  assert.deepEqual(obtenerSeccionesVisibles('contacto'), ['contacto']);
});

test('obtenerSeccionesVisibles: "certificaciones" agrupa Formación y Aptitudes', () => {
  assert.deepEqual(obtenerSeccionesVisibles('certificaciones'), ['certificaciones', 'aptitudes']);
});

test('obtenerSeccionesVisibles: "buscar" muestra solo el buscador en reposo y agrega secciones coincidentes al buscar', () => {
  assert.deepEqual(obtenerSeccionesVisibles('buscar'), ['search-section']);
  assert.deepEqual(
    obtenerSeccionesVisibles('buscar', { activo: false, tieneProyectos: true }),
    ['search-section']
  );
  assert.deepEqual(
    obtenerSeccionesVisibles('buscar', {
      activo: true,
      tieneProyectos: true,
      tieneSkills: false,
      tieneExperiencia: true
    }),
    ['search-section', 'proyectos', 'trayectoria']
  );
  assert.deepEqual(
    obtenerSeccionesVisibles('buscar', {
      activo: true,
      tieneProyectos: true,
      tieneSkills: true,
      tieneExperiencia: true
    }),
    ['search-section', 'proyectos', 'skills', 'trayectoria']
  );
});

test('SECCIONES_PANEL cubre todas las secciones retornadas por todas las pestañas válidas', () => {
  for (const tab of PESTANAS_VALIDAS) {
    const secciones = obtenerSeccionesVisibles(tab, {
      activo: true,
      tieneProyectos: true,
      tieneSkills: true,
      tieneExperiencia: true
    });
    for (const sec of secciones) {
      assert.equal(SECCIONES_PANEL.includes(sec), true, `Falta ${sec} en SECCIONES_PANEL`);
    }
  }
});
