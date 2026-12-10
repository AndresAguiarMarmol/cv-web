const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const {
  toFirestoreValue,
  fromFirestoreValue,
  toFirestoreDocument,
  fromFirestoreDocument,
  esPerfilValido,
  construirUrlDocumentoFirestore,
  cargarPerfilDesdeFirestore
} = require('../assets/js/firebase-data.js');

function cargarProfileDataLocal() {
  const code = fs.readFileSync(path.join(__dirname, '../assets/js/data.js'), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  return JSON.parse(JSON.stringify(vm.runInContext(code + '; PROFILE_DATA;', ctx)));
}

test('toFirestoreDocument y fromFirestoreDocument: preservan íntegro PROFILE_DATA (roundtrip exacto)', () => {
  const original = cargarProfileDataLocal();
  const docFirestore = toFirestoreDocument(original);
  const reconstruido = fromFirestoreDocument(docFirestore);

  assert.equal(esPerfilValido(reconstruido), true);
  assert.deepEqual(reconstruido, original);
});

test('toFirestoreValue y fromFirestoreValue: manejan primitivos, arreglos vacíos, null y objetos anidados', () => {
  const muestra = {
    texto: 'Andrés Aguiar',
    entero: 40,
    decimal: 3.66,
    activo: true,
    vacio: null,
    lista: ['a', { nested: 123, ok: false }],
    listaVacia: []
  };

  const doc = toFirestoreDocument(muestra);
  assert.equal(doc.fields.entero.integerValue, '40');
  assert.equal(doc.fields.decimal.doubleValue, 3.66);
  assert.deepEqual(fromFirestoreDocument(doc), muestra);
  assert.equal(fromFirestoreValue({ timestampValue: '2026-12-10T20:00:00Z' }), '2026-12-10T20:00:00Z');
});

test('construirUrlDocumentoFirestore: genera ruta REST v1 correcta con y sin apiKey', () => {
  const urlSinKey = construirUrlDocumentoFirestore({
    projectId: 'cv-web-andres-aguiar',
    databaseId: '(default)',
    collection: 'cv_profile',
    documentId: 'main'
  });
  assert.equal(
    urlSinKey,
    'https://firestore.googleapis.com/v1/projects/cv-web-andres-aguiar/databases/(default)/documents/cv_profile/main'
  );

  const urlConKey = construirUrlDocumentoFirestore({
    projectId: 'cv-web-andres-aguiar',
    apiKey: 'AIzaTestKey123'
  });
  assert.equal(
    urlConKey,
    'https://firestore.googleapis.com/v1/projects/cv-web-andres-aguiar/databases/(default)/documents/cv_profile/main?key=AIzaTestKey123'
  );
  assert.equal(construirUrlDocumentoFirestore({}), '');
});

test('esPerfilValido: rechaza documentos incompletos o corruptos', () => {
  assert.equal(esPerfilValido(null), false);
  assert.equal(esPerfilValido({}), false);
  assert.equal(esPerfilValido({ personal: { name: 'Andrés' }, projects: [] }), false);
  assert.equal(esPerfilValido(cargarProfileDataLocal()), true);
});

test('cargarPerfilDesdeFirestore: retorna datos remotos cuando Firestore responde 200 válido', async () => {
  const local = cargarProfileDataLocal();
  const remoto = JSON.parse(JSON.stringify(local));
  remoto.personal.location = 'Santiago, Chile (Firestore)';

  const mockFetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      name: 'projects/cv-web-andres-aguiar/databases/(default)/documents/cv_profile/main',
      fields: toFirestoreDocument(remoto).fields,
      updateTime: '2026-12-10T21:00:00Z'
    })
  });

  const resultado = await cargarPerfilDesdeFirestore(
    { projectId: 'cv-web-andres-aguiar', collection: 'cv_profile', documentId: 'main' },
    local,
    mockFetch
  );

  assert.equal(resultado.source, 'firestore');
  assert.equal(resultado.data.personal.location, 'Santiago, Chile (Firestore)');
  assert.equal(resultado.updatedAt, '2026-12-10T21:00:00Z');
});

test('cargarPerfilDesdeFirestore: aplica fallback transparente al perfil local ante error de red o HTTP 500', async () => {
  const local = cargarProfileDataLocal();

  const resHttpError = await cargarPerfilDesdeFirestore(
    { projectId: 'cv-web-andres-aguiar' },
    local,
    async () => ({ ok: false, status: 500 })
  );
  assert.equal(resHttpError.source, 'local');
  assert.deepEqual(resHttpError.data, local);

  const resNetworkError = await cargarPerfilDesdeFirestore(
    { projectId: 'cv-web-andres-aguiar' },
    local,
    async () => { throw new Error('Offline'); }
  );
  assert.equal(resNetworkError.source, 'local');
  assert.deepEqual(resNetworkError.data, local);
});
