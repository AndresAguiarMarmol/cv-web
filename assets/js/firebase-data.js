/**
 * Módulo de Datos en Cloud Firestore con Fallback Local Automático (Spec 007)
 * Permite leer el perfil profesional (PROFILE_DATA) desde Cloud Firestore
 * mediante la API REST v1 sin dependencias externas ni pasos de compilación,
 * conservando compatibilidad total offline y con file://.
 *
 * Soporta ejecución dual: Navegador (window.FirebaseDataModule) y Node.js (CommonJS / node --test)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FirebaseDataModule = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /**
   * Convierte un valor JavaScript estándar al formato tipado de Firestore REST API v1.
   * @param {*} valor
   * @returns {Object}
   */
  function toFirestoreValue(valor) {
    if (valor === null || typeof valor === 'undefined') {
      return { nullValue: null };
    }
    if (typeof valor === 'boolean') {
      return { booleanValue: valor };
    }
    if (typeof valor === 'number') {
      if (Number.isInteger(valor)) {
        return { integerValue: String(valor) };
      }
      return { doubleValue: valor };
    }
    if (typeof valor === 'string') {
      return { stringValue: valor };
    }
    if (Array.isArray(valor)) {
      return {
        arrayValue: {
          values: valor.map(item => toFirestoreValue(item))
        }
      };
    }
    if (typeof valor === 'object') {
      const fields = {};
      for (const [k, v] of Object.entries(valor)) {
        if (typeof v !== 'undefined' && typeof v !== 'function') {
          fields[k] = toFirestoreValue(v);
        }
      }
      return { mapValue: { fields } };
    }
    return { stringValue: String(valor) };
  }

  /**
   * Convierte un nodo tipado de Firestore REST API v1 a un valor JavaScript estándar.
   * @param {Object} nodo
   * @returns {*}
   */
  function fromFirestoreValue(nodo) {
    if (!nodo || typeof nodo !== 'object') return null;
    if ('nullValue' in nodo) return null;
    if ('booleanValue' in nodo) return Boolean(nodo.booleanValue);
    if ('integerValue' in nodo) return Number(nodo.integerValue);
    if ('doubleValue' in nodo) return Number(nodo.doubleValue);
    if ('stringValue' in nodo) return String(nodo.stringValue);
    if ('timestampValue' in nodo) return String(nodo.timestampValue);
    if ('referenceValue' in nodo) return String(nodo.referenceValue);
    if ('bytesValue' in nodo) return String(nodo.bytesValue);
    if ('arrayValue' in nodo) {
      const values = nodo.arrayValue && Array.isArray(nodo.arrayValue.values)
        ? nodo.arrayValue.values
        : [];
      return values.map(v => fromFirestoreValue(v));
    }
    if ('mapValue' in nodo) {
      const result = {};
      const fields = (nodo.mapValue && nodo.mapValue.fields) ? nodo.mapValue.fields : {};
      for (const [k, v] of Object.entries(fields)) {
        result[k] = fromFirestoreValue(v);
      }
      return result;
    }
    return null;
  }

  /**
   * Serializa un objeto plano al formato de documento de Firestore REST API v1.
   * @param {Object} obj
   * @returns {{ fields: Object }}
   */
  function toFirestoreDocument(obj) {
    const fields = {};
    if (obj && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v !== 'undefined' && typeof v !== 'function') {
          fields[k] = toFirestoreValue(v);
        }
      }
    }
    return { fields };
  }

  /**
   * Deserializa un documento devuelto por Firestore REST API v1 a un objeto plano.
   * @param {Object} doc
   * @returns {Object|null}
   */
  function fromFirestoreDocument(doc) {
    if (!doc || typeof doc !== 'object' || !doc.fields || typeof doc.fields !== 'object') {
      return null;
    }
    const result = {};
    for (const [k, v] of Object.entries(doc.fields)) {
      result[k] = fromFirestoreValue(v);
    }
    return result;
  }

  /**
   * Valida que un objeto de perfil contenga las secciones mínimas exigidas por la UI.
   * @param {Object} perfil
   * @returns {boolean}
   */
  function esPerfilValido(perfil) {
    if (!perfil || typeof perfil !== 'object') return false;
    if (!perfil.personal || typeof perfil.personal.name !== 'string' || !perfil.personal.name.trim()) {
      return false;
    }
    if (!Array.isArray(perfil.projects) || perfil.projects.length === 0) return false;
    if (!Array.isArray(perfil.experience) || perfil.experience.length === 0) return false;
    if (!perfil.technicalSkills || typeof perfil.technicalSkills !== 'object') return false;
    if (!perfil.educationAndCerts || typeof perfil.educationAndCerts !== 'object') return false;
    return true;
  }

  /**
   * Construye la URL de lectura/escritura del documento en Firestore REST API v1.
   * @param {Object} config
   * @returns {string}
   */
  function construirUrlDocumentoFirestore(config) {
    if (!config || !config.projectId) return '';
    const projectId = encodeURIComponent(config.projectId);
    const databaseId = encodeURIComponent(config.databaseId || '(default)');
    const collection = encodeURIComponent(config.collection || 'cv_profile');
    const documentId = encodeURIComponent(config.documentId || 'main');
    const base = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents/${collection}/${documentId}`;
    return config.apiKey ? `${base}?key=${encodeURIComponent(config.apiKey)}` : base;
  }

  /**
   * Carga el perfil profesional desde Cloud Firestore con fallback automático al objeto local.
   * @param {Object} config
   * @param {Object} fallbackData
   * @param {Function} [fetchImpl]
   * @param {number} [timeoutMs]
   * @returns {Promise<{ data: Object, source: 'firestore'|'local', updatedAt?: string|null, error?: string }>}
   */
  async function cargarPerfilDesdeFirestore(config, fallbackData, fetchImpl, timeoutMs = 6000) {
    const fetcher = fetchImpl || (typeof fetch === 'function' ? fetch.bind(globalThis) : null);
    const url = construirUrlDocumentoFirestore(config);

    if (!url || !fetcher) {
      return { data: fallbackData, source: 'local', updatedAt: null };
    }

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetcher(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller ? controller.signal : undefined
      });

      if (!response || !response.ok) {
        return {
          data: fallbackData,
          source: 'local',
          updatedAt: null,
          error: `HTTP ${response ? response.status : 'unknown'}`
        };
      }

      const docJson = await response.json();
      const parsed = fromFirestoreDocument(docJson);

      if (!esPerfilValido(parsed)) {
        return {
          data: fallbackData,
          source: 'local',
          updatedAt: null,
          error: 'Invalid Firestore profile payload'
        };
      }

      return {
        data: parsed,
        source: 'firestore',
        updatedAt: docJson.updateTime || parsed._updatedAt || null
      };
    } catch (err) {
      return {
        data: fallbackData,
        source: 'local',
        updatedAt: null,
        error: err && err.message ? err.message : 'Network error'
      };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  return {
    toFirestoreValue,
    fromFirestoreValue,
    toFirestoreDocument,
    fromFirestoreDocument,
    esPerfilValido,
    construirUrlDocumentoFirestore,
    cargarPerfilDesdeFirestore
  };
});
