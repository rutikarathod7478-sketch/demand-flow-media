# DemandFlow Media — 3D Female Character Production Pack

> [!IMPORTANT]
> **Status Disclosure**: Blender is not installed on this build host, so the sculpted `.blend` source file and final `.glb` mesh/rig cannot be authored automatically here. This pack provides the approved 2D concept & turnaround reference sheets, Blender validation/export automation, Three.js GLB validator CLI, facial blendshape/viseme specification, and React Three Fiber integration ready for the final `presenter.glb`.

---

## 1. Concept Design & Turnaround References (2D Artist Reference)

- **Concept Design**: [docs/assets/presenter-concept.jpg](./assets/presenter-concept.jpg) — Original Disney-inspired stylized 3D corporate female Indian ambassador in tailored navy-charcoal blazer, crisp ivory blouse, formal trousers, and subtle pearl stud earrings.
- **Character Turnaround (Front / Side / Back A-Pose)**: [docs/assets/presenter-turnaround.jpg](./assets/presenter-turnaround.jpg) — Balanced natural proportions aligned for symmetrical Blender modeling and rigging.

---

## 2. Modular Material & Outfit Naming (Color-Customizable)

Keep materials separated so the frontend (`modularOutfitColors` in [PresenterModel.tsx](../apps/web/src/components/digital-presenter/PresenterModel.tsx)) can recolor clothing dynamically once DemandFlow Media brand colors are finalized:

| Material Name     | Mesh Region                        | Configurable via Frontend     |
| ----------------- | ---------------------------------- | ----------------------------- |
| `Mat_Blazer`      | Tailored corporate blazer + lapels | Yes (`outfitColors.blazer`)   |
| `Mat_Trousers`    | Formal tailored trousers           | Yes (`outfitColors.trousers`) |
| `Mat_Blouse`      | Inner blouse / collar              | Yes (`outfitColors.blouse`)   |
| `Mat_Accessories` | Pearl studs / buttons / clasp      | Yes (`outfitColors.accent`)   |
| `Mat_Skin`        | Head, neck, hands                  | No                            |
| `Mat_Hair`        | Hair cap & stylized strands        | No                            |
| `Mat_Footwear`    | Formal low-heel shoes              | No                            |
| `Mat_EyeIris`     | Iris & pupil shader                | No                            |

---

## 3. Facial Blendshape Documentation

All shape keys must be exported on the facial mesh (`export_morph=True`) using exact names:

| Blendshape Name   | Purpose                          | Driving System                                 |
| ----------------- | -------------------------------- | ---------------------------------------------- |
| `jawOpen`         | Vertical jaw opening             | `lipSyncEngine.ts` + `PresenterLipSync.tsx`    |
| `eyeBlinkLeft`    | Left eyelid close (`0..1`)       | Periodic blink timer in `PresenterLipSync.tsx` |
| `eyeBlinkRight`   | Right eyelid close (`0..1`)      | Periodic blink timer in `PresenterLipSync.tsx` |
| `mouthSmileLeft`  | Warm presenter smile (left)      | Idle/speaking expression baseline              |
| `mouthSmileRight` | Warm presenter smile (right)     | Idle/speaking expression baseline              |
| `browInnerUp`     | Attentive / expressive brow lift | Listening / thinking / expressive states       |

---

## 4. Viseme Mapping Documentation (11 Visemes)

Matches [visemes.config.ts](../apps/web/src/components/digital-presenter/config/visemes.config.ts) and [lipSyncEngine.ts](../apps/web/src/components/digital-presenter/services/lipSyncEngine.ts):

| Viseme ID | GLB Blendshape Name | Phoneme / Letter Group       | Jaw Open Factor |
| --------- | ------------------- | ---------------------------- | --------------- |
| `Rest`    | `viseme_Rest`       | Neutral closed mouth / pause | `0.00`          |
| `AA`      | `viseme_AA`         | `/ɑː/` ("a", "k", "g")       | `0.72`          |
| `E`       | `viseme_E`          | `/ɛ/` ("e", "s", "z", "c")   | `0.45`          |
| `I`       | `viseme_I`          | `/ɪ/` ("i", "j")             | `0.35`          |
| `O`       | `viseme_O`          | `/ɔ/` ("o")                  | `0.58`          |
| `U`       | `viseme_U`          | `/uː/` ("u")                 | `0.42`          |
| `FV`      | `viseme_FV`         | Labiodental `/f, v/`         | `0.14`          |
| `L`       | `viseme_L`          | Alveolar `/l, n/`            | `0.25`          |
| `MBP`     | `viseme_MBP`        | Bilabial `/m, b, p/`         | `0.05`          |
| `WQ`      | `viseme_WQ`         | Rounded `/w, q, r/`          | `0.26`          |
| `TH`      | `viseme_TH`         | Dental `/θ, ð, t, d/`        | `0.20`          |

---

## 5. Animation Library Specification (10 Clips)

Exported as NLA tracks in Blender and controlled by [PresenterAnimations.tsx](../apps/web/src/components/digital-presenter/PresenterAnimations.tsx):

| #   | Clip Name             | Loop Mode   | Mouth Channel Rule                                  |
| --- | --------------------- | ----------- | --------------------------------------------------- |
| 1   | `idle_standing`       | Loop        | Unanimated (neutral smile/blinks driven by browser) |
| 2   | `welcome_wave`        | Once / Hold | Unanimated (driven by lip-sync during greeting)     |
| 3   | `speaking_neutral`    | Loop        | **Must NOT keyframe `viseme_*` or `jawOpen`**       |
| 4   | `speaking_expressive` | Loop        | **Must NOT keyframe `viseme_*` or `jawOpen`**       |
| 5   | `explaining_left`     | Loop        | Unanimated                                          |
| 6   | `explaining_right`    | Loop        | Unanimated                                          |
| 7   | `pointing`            | Once / Loop | Unanimated                                          |
| 8   | `listening`           | Loop        | Unanimated (subtle head nod only)                   |
| 9   | `thinking`            | Loop        | Unanimated                                          |
| 10  | `goodbye`             | Once        | Unanimated                                          |

---

## 6. Asset Optimization & Three.js Compatibility Pipeline

### Targets

- **Triangle budget**: `25,000 – 50,000` tris total.
- **Armature bone count**: `<= 75` bones for mobile WebGL skinning limits.
- **Compression**: Draco mesh compression (`KHR_draco_mesh_compression`) + KTX2/WebP textures (`<= 2048px`).
- **File size budget**: `<= 15 MB` (`<= 8 MB` recommended).
- **Scale & Facing**: `1.68m – 1.72m` height, `Y = 0` feet, facing `+Z`, `+Y` up.

### Automated Validation Commands

1. **Inside Blender (validates rig, materials, shape keys, mouth-channel isolation & exports Draco GLB):**
   ```bash
   blender --background presenter.blend --python infrastructure/blender/validate_and_export_glb.py -- --output apps/web/public/models/presenter.glb
   ```
2. **Three.js / glTF Binary Validator (run before committing `presenter.glb`):**
   ```bash
   node infrastructure/scripts/validate-presenter-glb.mjs apps/web/public/models/presenter.glb
   ```
3. **Runtime React Three Fiber Validation**:
   Mount `<DigitalPresenter modelUrl="/models/presenter.glb" />` — [assetValidator.ts](../apps/web/src/components/digital-presenter/services/assetValidator.ts) automatically verifies all 10 clips and 17 morph targets on load.
