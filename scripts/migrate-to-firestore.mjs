/**
 * Script de Migración de PROFILE_DATA hacia Cloud Firestore (Spec 007)
 * Uso:
 *   node scripts/migrate-to-firestore.mjs
 *
 * Autenticación oficial soportada:
 *   - Variable de entorno GOOGLE_OAUTH_ACCESS_TOKEN
 *   - Sesión activa de Google Cloud CLI (`gcloud auth print-access-token`)
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const require = createRequire(import.meta.url);
const {
  toFirestoreDocument,
  fromFirestoreDocument,
  esPerfilValido,
  construirUrlDocumentoFirestore
} = require(path.join(ROOT_DIR, 'assets/js/firebase-data.js'));

function cargarConstanteJs(rutaRelativa, nombreConstante) {
  const fullPath = path.join(ROOT_DIR, rutaRelativa);
  const code = fs.readFileSync(fullPath, 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  return JSON.parse(JSON.stringify(vm.runInContext(`${code}\n;${nombreConstante};`, ctx)));
}

function obtenerAccessToken() {
  if (process.env.GOOGLE_OAUTH_ACCESS_TOKEN) {
    return process.env.GOOGLE_OAUTH_ACCESS_TOKEN.trim();
  }
  const cmd = process.platform === 'win32'
    ? 'gcloud.cmd auth print-access-token'
    : 'gcloud auth print-access-token';
  return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

async function main() {
  const profileData = cargarConstanteJs('assets/js/data.js', 'PROFILE_DATA');
  const firebaseConfig = cargarConstanteJs('assets/js/firebase-config.js', 'FIREBASE_CONFIG');

  if (!esPerfilValido(profileData)) {
    throw new Error('PROFILE_DATA local no supera la validación estructural.');
  }

  const token = obtenerAccessToken();
  if (!token) {
    throw new Error('No se pudo obtener un token OAuth válido. Ejecuta `gcloud auth login` o define GOOGLE_OAUTH_ACCESS_TOKEN.');
  }

  const payload = {
    ...profileData,
    _updatedAt: new Date().toISOString()
  };

  const docUrl = construirUrlDocumentoFirestore({
    projectId: firebaseConfig.projectId,
    databaseId: firebaseConfig.databaseId || '(default)',
    collection: firebaseConfig.collection || 'cv_profile',
    documentId: firebaseConfig.documentId || 'main'
  });

  const firestoreDoc = toFirestoreDocument(payload);

  console.log(`Migrando PROFILE_DATA a ${docUrl} ...`);
  const patchRes = await fetch(docUrl, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'x-goog-user-project': firebaseConfig.projectId
    },
    body: JSON.stringify(firestoreDoc)
  });

  if (!patchRes.ok) {
    const errBody = await patchRes.text();
    throw new Error(`Error al escribir en Firestore (HTTP ${patchRes.status}): ${errBody}`);
  }

  const written = await patchRes.json();
  console.log(`Documento escrito correctamente. updateTime: ${written.updateTime}`);

  // Verificación de integridad mediante lectura real
  const getRes = await fetch(docUrl, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
      'x-goog-user-project': firebaseConfig.projectId
    }
  });

  if (!getRes.ok) {
    const errBody = await getRes.text();
    throw new Error(`Error al verificar lectura en Firestore (HTTP ${getRes.status}): ${errBody}`);
  }

  const remoteJson = await getRes.json();
  const remoteData = fromFirestoreDocument(remoteJson);

  if (!esPerfilValido(remoteData)) {
    throw new Error('La verificación post-migración falló: el documento remoto no es válido.');
  }

  if (remoteData.projects.length !== profileData.projects.length) {
    throw new Error(`Discrepancia en cantidad de proyectos: local=${profileData.projects.length}, remoto=${remoteData.projects.length}`);
  }

  if (remoteData.experience.length !== profileData.experience.length) {
    throw new Error(`Discrepancia en cantidad de experiencias: local=${profileData.experience.length}, remoto=${remoteData.experience.length}`);
  }

  console.log(
    `Verificación OK: ${remoteData.personal.name} | ${remoteData.projects.length} proyectos | ${remoteData.experience.length} experiencias | ${remoteData.educationAndCerts.certifications.length} certificaciones.`
  );
}

main().catch((err) => {
  console.error('Fallo en migración a Firestore:', err.message);
  process.exit(1);
});
