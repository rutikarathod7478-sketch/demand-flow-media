# DemandFlow Media — 3D Digital Presenter Character Asset Specification

## 1. Visual & Brand Direction

- **Character Persona**: Professional female digital brand ambassador for DemandFlow Media — friendly, poised, confident, and articulate.
- **Art Style**: Original Disney-inspired stylized 3D aesthetic (clean silhouette, expressive eyes, smooth facial planes, natural human proportions — not uncanny photorealism and not a low-effort chibi/robot avatar).
- **Wardrobe**: Formal corporate attire (tailored blazer, structured blouse/collar, subtle professional accessories, neutral/brand-adaptable fabric materials).

## 2. File Format & Optimization Budgets

- **Format**: Binary glTF 2.0 (`.glb`), target file path `apps/web/public/models/presenter.glb`.
- **Geometry Budget**: `25,000 – 50,000` triangles total (single combined or clean modular meshes; avoid excessive sub-meshes).
- **Compression**:
  - Mesh compression: **Draco** (`EXT_mesh_features` / `KHR_draco_mesh_compression`).
  - Texture compression: **KTX2 / Basis Universal** or optimized WebP, max resolution `2048x2048` for face/suit, `1024x1024` for hair/accessories.
- **Materials**: Standard `KHR_materials_pbrSpecularGlossiness` avoided; use **glTF 2.0 PBR Metallic-Roughness** (`baseColor`, `normal`, `roughness`, `metallic`, subtle `subsurface` look baked or clean skin roughness).
- **Origin & Scale**: Real-world meters (`1.68m – 1.72m` height), feet resting at `Y = 0`, facing `+Z`.

## 3. Skeleton & Rigging Requirements

- Standard humanoid hierarchy:
  - `Hips` -> `Spine` -> `Chest` -> `Neck` -> `Head`
  - `LeftEye`, `RightEye` (or eye-look bones / blendshapes)
  - `Jaw` (optional bone if not driven solely by `jawOpen` morph target)
  - `LeftShoulder` -> `LeftArm` -> `LeftForeArm` -> `LeftHand` (+ finger curl bones for gestures)
  - `RightShoulder` -> `RightArm` -> `RightForeArm` -> `RightHand` (+ finger curl bones for gestures)
- Keep bone count `<= 75` for mobile WebGL shader uniform compatibility.

## 4. Required Morph Targets (Blendshapes)

All facial blendshapes must live on the head/face mesh (`morphTargetDictionary`) using exact names validated by [assetValidator.ts](../apps/web/src/components/digital-presenter/services/assetValidator.ts):

### Facial Expression & Blink Controls

- `jawOpen`
- `eyeBlinkLeft`
- `eyeBlinkRight`
- `mouthSmileLeft` (recommended)
- `mouthSmileRight` (recommended)
- `browInnerUp` (recommended)

### Viseme Blendshapes (Oculus / Lip-Sync Standard)

- `viseme_sil` (neutral closed mouth)
- `viseme_PP` (p, b, m)
- `viseme_FF` (f, v)
- `viseme_TH` (th)
- `viseme_DD` (t, d)
- `viseme_kk` (k, g)
- `viseme_CH` (ch, j, sh)
- `viseme_SS` (s, z)
- `viseme_nn` (n, l)
- `viseme_RR` (r)
- `viseme_aa` (ah)
- `viseme_E` (eh)
- `viseme_I` (ih)
- `viseme_O` (oh)
- `viseme_U` (oo)

## 5. Required Animation Clips (NLA Tracks)

Export embedded glTF animation clips with exact names (case-insensitive):

1. `idle` — calm breathing, natural weight shift, subtle posture loop.
2. `greeting` — welcoming wave/nod opening gesture.
3. `speaking` — balanced conversational upper-body & hand cadence.
4. `explaining` — open-palm explanatory hand gestures and attentive head tilts.
5. `pointing` — directional gesture toward UI/website sections.
6. `listening` — attentive posture with gentle affirmative micro-nods.
7. `thinking` — poised thoughtful pause while AI response generates.
8. `goodbye` — polite closing nod/wave.

## 6. Asset Validation Checklist Before Integration

1. Place the exported file at `apps/web/public/models/presenter.glb`.
2. Pass `modelUrl="/models/presenter.glb"` to `<DigitalPresenter modelUrl="/models/presenter.glb" />`.
3. Verify `validatePresenterAsset()` reports `valid: true`, `missingClips: []`, and `missingMorphTargets: []`.
4. Confirm WebGL rendering at `>= 30 FPS` on mobile emulation and clean fallback when WebGL is disabled.
