import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const GLB_MAGIC = 0x46546c67; // 'glTF'
const JSON_CHUNK_TYPE = 0x4e4f534a; // 'JSON'

export const REQUIRED_CLIPS = [
  'idle_standing',
  'welcome_wave',
  'speaking_neutral',
  'speaking_expressive',
  'explaining_left',
  'explaining_right',
  'pointing',
  'listening',
  'thinking',
  'goodbye',
];

export const REQUIRED_MORPH_TARGETS = [
  'jawOpen',
  'eyeBlinkLeft',
  'eyeBlinkRight',
  'mouthSmileLeft',
  'mouthSmileRight',
  'browInnerUp',
  'viseme_Rest',
  'viseme_AA',
  'viseme_E',
  'viseme_I',
  'viseme_O',
  'viseme_U',
  'viseme_FV',
  'viseme_L',
  'viseme_MBP',
  'viseme_WQ',
  'viseme_TH',
];

export const REQUIRED_MODULAR_MATERIALS = [
  'Mat_Skin',
  'Mat_Hair',
  'Mat_Blazer',
  'Mat_Blouse',
  'Mat_Trousers',
  'Mat_Footwear',
  'Mat_Accessories',
  'Mat_EyeIris',
];

export function parseGlbJsonChunk(buffer) {
  if (buffer.length < 20) {
    throw new Error('Invalid GLB: file smaller than 20-byte header.');
  }

  const magic = buffer.readUInt32LE(0);
  const version = buffer.readUInt32LE(4);
  if (magic !== GLB_MAGIC || version !== 2) {
    throw new Error(`Invalid GLB header (magic=${magic}, version=${version}).`);
  }

  const chunkLength = buffer.readUInt32LE(12);
  const chunkType = buffer.readUInt32LE(16);
  if (chunkType !== JSON_CHUNK_TYPE) {
    throw new Error('Invalid GLB: first chunk must be JSON.');
  }
  if (20 + chunkLength > buffer.length) {
    throw new Error('Invalid GLB: truncated JSON chunk.');
  }

  const jsonText = buffer.subarray(20, 20 + chunkLength).toString('utf8');
  return JSON.parse(jsonText);
}

export function validateGlbBuffer(buffer) {
  const gltf = parseGlbJsonChunk(buffer);
  const sizeBytes = buffer.length;

  const detectedMaterials = (gltf.materials ?? []).map((m) => m.name).filter(Boolean);
  const missingMaterials = REQUIRED_MODULAR_MATERIALS.filter(
    (req) => !detectedMaterials.includes(req),
  );

  const detectedClips = (gltf.animations ?? []).map((a) => a.name).filter(Boolean);
  const clipSet = new Set(detectedClips.map((c) => c.toLowerCase()));
  const missingClips = REQUIRED_CLIPS.filter((c) => !clipSet.has(c.toLowerCase()));

  const morphNames = new Set();
  for (const mesh of gltf.meshes ?? []) {
    const names = mesh.extras?.targetNames;
    if (Array.isArray(names)) {
      for (const n of names) morphNames.add(String(n));
    }
    for (const prim of mesh.primitives ?? []) {
      const pNames = prim.extras?.targetNames;
      if (Array.isArray(pNames)) {
        for (const n of pNames) morphNames.add(String(n));
      }
    }
  }
  const missingMorphTargets = REQUIRED_MORPH_TARGETS.filter((t) => !morphNames.has(t));

  const skins = gltf.skins ?? [];
  const maxJoints = skins.reduce((max, s) => Math.max(max, s.joints?.length ?? 0), 0);

  const errors = [];
  if (skins.length === 0) errors.push('Missing skeleton/skin.');
  if (maxJoints > 75)
    errors.push(`Joint count ${maxJoints} exceeds mobile target (<=75).`);
  if (missingClips.length > 0)
    errors.push(`Missing animation clips: ${missingClips.join(', ')}`);
  if (missingMorphTargets.length > 0) {
    errors.push(`Missing morph targets: ${missingMorphTargets.join(', ')}`);
  }
  if (missingMaterials.length > 0) {
    errors.push(`Missing modular materials: ${missingMaterials.join(', ')}`);
  }
  if (sizeBytes > 15 * 1024 * 1024) {
    errors.push(
      `File size ${(sizeBytes / (1024 * 1024)).toFixed(2)}MB exceeds 15MB budget.`,
    );
  }

  return {
    valid: errors.length === 0,
    sizeBytes,
    skinCount: skins.length,
    maxJoints,
    detectedMaterials,
    missingMaterials,
    detectedClips,
    missingClips,
    detectedMorphTargets: [...morphNames],
    missingMorphTargets,
    extensionsUsed: gltf.extensionsUsed ?? [],
    errors,
  };
}

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const target = process.argv[2] ?? 'apps/web/public/models/presenter.glb';
  if (!fs.existsSync(target)) {
    console.error(`[glb-validator] File not found: ${target}`);
    process.exit(1);
  }
  const report = validateGlbBuffer(fs.readFileSync(target));
  console.info(JSON.stringify(report, null, 2));
  if (!report.valid) {
    process.exit(1);
  }
}
