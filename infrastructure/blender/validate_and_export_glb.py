"""
Blender 4.x Validation & glTF 2.0 (.glb) Export Script for DemandFlow Media Presenter
Run inside Blender:
  blender --background presenter.blend --python infrastructure/blender/validate_and_export_glb.py -- --output apps/web/public/models/presenter.glb
"""

import sys
import bpy

REQUIRED_CLIPS = [
    "idle_standing",
    "welcome_wave",
    "speaking_neutral",
    "speaking_expressive",
    "explaining_left",
    "explaining_right",
    "pointing",
    "listening",
    "thinking",
    "goodbye",
]

REQUIRED_SHAPE_KEYS = [
    "jawOpen",
    "eyeBlinkLeft",
    "eyeBlinkRight",
    "mouthSmileLeft",
    "mouthSmileRight",
    "browInnerUp",
    "viseme_Rest",
    "viseme_AA",
    "viseme_E",
    "viseme_I",
    "viseme_O",
    "viseme_U",
    "viseme_FV",
    "viseme_L",
    "viseme_MBP",
    "viseme_WQ",
    "viseme_TH",
]

REQUIRED_MATERIALS = [
    "Mat_Skin",
    "Mat_Hair",
    "Mat_Blazer",
    "Mat_Blouse",
    "Mat_Trousers",
    "Mat_Footwear",
    "Mat_Accessories",
    "Mat_EyeIris",
]


def validate_scene() -> list[str]:
    errors: list[str] = []

    armatures = [obj for obj in bpy.data.objects if obj.type == "ARMATURE"]
    if not armatures:
        errors.append("Missing armature/skeleton object.")
    else:
        bone_count = len(armatures[0].data.bones)
        if bone_count > 75:
            errors.append(f"Armature has {bone_count} bones (recommended <= 75 for mobile WebGL).")

    shape_keys: set[str] = set()
    for mesh_obj in bpy.data.objects:
        if mesh_obj.type == "MESH" and mesh_obj.data.shape_keys:
            for key in mesh_obj.data.shape_keys.key_blocks:
                shape_keys.add(key.name)

    missing_keys = [k for k in REQUIRED_SHAPE_KEYS if k not in shape_keys]
    if missing_keys:
        errors.append(f"Missing shape keys: {', '.join(missing_keys)}")

    action_names = {action.name for action in bpy.data.actions}
    missing_clips = [c for c in REQUIRED_CLIPS if c not in action_names]
    if missing_clips:
        errors.append(f"Missing animation actions: {', '.join(missing_clips)}")

    # Ensure speaking actions do not lock mouth/viseme shape key fcurves
    for clip_name in ("speaking_neutral", "speaking_expressive"):
        action = bpy.data.actions.get(clip_name)
        if action:
            for fc in action.fcurves:
                if "viseme_" in fc.data_path or "jawOpen" in fc.data_path:
                    errors.append(
                        f"Action '{clip_name}' drives '{fc.data_path}' — mouth channels must remain free for browser lip-sync."
                    )

    material_names = {mat.name for mat in bpy.data.materials}
    missing_mats = [m for m in REQUIRED_MATERIALS if m not in material_names]
    if missing_mats:
        errors.append(f"Missing separated modular materials: {', '.join(missing_mats)}")

    return errors


def export_glb(output_path: str) -> None:
    bpy.ops.export_scene.gltf(
        filepath=output_path,
        export_format="GLB",
        use_selection=False,
        export_apply=False,
        export_yup=True,
        export_materials="EXPORT",
        export_skins=True,
        export_morph=True,
        export_morph_normal=False,
        export_animations=True,
        export_nla_strips=True,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )


def main() -> None:
    argv = sys.argv
    output_path = "apps/web/public/models/presenter.glb"
    if "--" in argv:
        extra = argv[argv.index("--") + 1 :]
        if "--output" in extra:
            idx = extra.index("--output")
            if idx + 1 < len(extra):
                output_path = extra[idx + 1]

    errors = validate_scene()
    if errors:
        for err in errors:
            print(f"[blender-validate] ERROR: {err}", file=sys.stderr)
        sys.exit(1)

    export_glb(output_path)
    print(f"[blender-validate] Exported validated GLB to {output_path}")


if __name__ == "__main__":
    main()
