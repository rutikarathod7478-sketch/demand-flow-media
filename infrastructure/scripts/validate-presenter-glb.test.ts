import { describe, expect, it } from 'vitest';
import {
  REQUIRED_CLIPS,
  REQUIRED_MODULAR_MATERIALS,
  REQUIRED_MORPH_TARGETS,
  validateGlbBuffer,
} from './validate-presenter-glb.mjs';

function buildTestGlb(gltfJson: Record<string, unknown>): Buffer {
  const jsonBytes = Buffer.from(JSON.stringify(gltfJson), 'utf8');
  const padLen = (4 - (jsonBytes.length % 4)) % 4;
  const paddedJson = Buffer.concat([jsonBytes, Buffer.alloc(padLen, 0x20)]);

  const totalLength = 12 + 8 + paddedJson.length;
  const header = Buffer.alloc(20);
  header.writeUInt32LE(0x46546c67, 0); // glTF
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);
  header.writeUInt32LE(paddedJson.length, 12);
  header.writeUInt32LE(0x4e4f534a, 16); // JSON

  return Buffer.concat([header, paddedJson]);
}

describe('Three.js Presenter GLB Binary Validator', () => {
  it('passes a fully compliant presenter GLB metadata manifest', () => {
    const buf = buildTestGlb({
      asset: { version: '2.0' },
      skins: [{ joints: [1, 2, 3, 4] }],
      materials: REQUIRED_MODULAR_MATERIALS.map((name) => ({ name })),
      meshes: [{ name: 'Head', extras: { targetNames: REQUIRED_MORPH_TARGETS } }],
      animations: REQUIRED_CLIPS.map((name) => ({ name })),
      extensionsUsed: ['KHR_draco_mesh_compression'],
    });

    const report = validateGlbBuffer(buf);
    expect(report.valid).toBe(true);
    expect(report.errors).toEqual([]);
    expect(report.detectedClips).toHaveLength(10);
    expect(report.detectedMorphTargets).toHaveLength(17);
  });

  it('rejects GLB missing required visemes, clips, or materials', () => {
    const buf = buildTestGlb({
      asset: { version: '2.0' },
      skins: [],
      materials: [{ name: 'DefaultMat' }],
      meshes: [{ name: 'Body', extras: { targetNames: ['jawOpen'] } }],
      animations: [{ name: 'idle_standing' }],
    });

    const report = validateGlbBuffer(buf);
    expect(report.valid).toBe(false);
    expect(report.missingClips.length).toBe(9);
    expect(report.missingMorphTargets.length).toBe(16);
    expect(report.missingMaterials.length).toBe(8);
  });
});
