// .paleo session file (JSON). Schema 0.2 — brief §6: schemaVersion, catalogVersion, sceneContext, layers, userNames.
// Vertices and edges reference stable catalogue ids (HIP n / HYG n). Unknown ids survive an import, flagged "unresolved".
export const SCHEMA_VERSION = '0.2';

export function exportPaleo({ catalogVersion, scene, layers, userNames, view }) {
  return {
    schemaVersion: SCHEMA_VERSION,
    app: 'paleo-astro-phone v3',
    exportedAt: new Date().toISOString(),
    catalogVersion,
    sceneContext: { epochYear: scene.year, epochLabel: scene.label, convention: scene.convention, frame: scene.frame, culture: scene.culture, view, note: scene.year !== 'now' ? 'projection rétrospective : figures modernes projetées sur un ciel calculé' : undefined },
    layers: layers.map(l => ({
      id: l.id, type: l.type, title: l.title, style: l.style, visible: l.visible,
      status: l.status, source: l.source, collection: l.collection, label: l.label,
      vertices: l.vertexIds, edges: l.edgeIds, sound: l.sound || undefined, unresolved: l.unresolved?.length ? l.unresolved : undefined,
    })),
    userNames: userNames || {},
  };
}

export function importPaleo(text) {
  let doc;
  try { doc = JSON.parse(text); } catch { throw new Error('Fichier illisible : JSON invalide.'); }
  if (!doc || typeof doc !== 'object' || !Array.isArray(doc.layers)) throw new Error('Fichier .paleo sans calques.');
  const major = String(doc.schemaVersion || '').split('.')[0];
  if (major !== '0') throw new Error('Version de schéma non prise en charge : ' + doc.schemaVersion);
  const layers = doc.layers.map((l, k) => ({
    id: String(l.id || 'import-' + k), type: l.type === 'editorial' ? 'editorial' : 'user',
    title: String(l.title || 'Tracé importé'), style: ['plein', 'tirets', 'pointillé'].includes(l.style) ? l.style : 'plein',
    visible: l.visible !== false, status: l.status, source: l.source, collection: l.collection, sound: l.sound && typeof l.sound === 'object' ? l.sound : undefined,
    vertexIds: Array.isArray(l.vertices) ? l.vertices.map(String) : [],
    edgeIds: Array.isArray(l.edges) ? l.edges.filter(e => Array.isArray(e) && e.length === 2).map(e => [String(e[0]), String(e[1])]) : [],
  }));
  return { layers, sceneContext: doc.sceneContext || null, userNames: doc.userNames || {}, catalogVersion: doc.catalogVersion };
}

export function downloadJSON(obj, filename) {
  const blob = new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
