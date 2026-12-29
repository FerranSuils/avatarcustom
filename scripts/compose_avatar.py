#!/usr/bin/env python3
"""Compone un avatar combinando seed (foto DNI) + variantes elegidas de la biblioteca.

Estrategia:
  1) Modo local (PIL): preview QA compositado. Recorta el fondo opaco de cada
     pieza (las variantes de agy son 1024x1024 con fondo plano), la escala al
     tamaño canónico del rostro y la pega anclada según face-template.json.
     La versión fotorrealista final se genera vía agy (--prompt-only).
  2) Modo agy: imprime el prompt de composición multi-imagen (seed + partes exactas).

Uso:
  .venv/bin/python scripts/compose_avatar.py --pick eyes=07 --pick nose=03 \
      --pick mouth=12 --preview assets/avatars/preview.png
  .venv/bin/python scripts/compose_avatar.py --pick eyes=07 --prompt-only
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTS = ROOT / "assets" / "parts"

# Tamaño de cada pieza como fracción del ancho del lienzo (ancho destino).
# Alturas derivadas manteniendo el aspecto del bbox recortado.
SIZE_FRAC = {
    "eyes": 0.20,        # par completo (ambos ojos, bbox incluye separación)
    "eyebrows": 0.24,    # par completo
    "nose": 0.13,
    "mouth": 0.18,
    "facial_hair": 0.30, # zona boca+barba
    "gender": 0.30,      # pieza indicativa (meta)
    "ears": 0.10,        # una oreja
    "skin": 0.30,
    "hair": 0.42,
    "face_shape": 0.34,
}

def load_template():
    return json.loads((PARTS / "face-template.json").read_text())

def resolve(cat: str, idx) -> Path:
    p = PARTS / cat / f"variant-{int(idx):02d}.png"
    if not p.exists():
        sys.exit(f"[error] falta la variante: {p.relative_to(ROOT)}")
    return p

def crop_content(img):
    """Recorta el fondo plano: bbox de píxeles que difieren del color de esquina."""
    from PIL import Image, ImageChops
    img = img.convert("RGB")
    bg = Image.new("RGB", img.size, img.getpixel((5, 5)))
    diff = ImageChops.difference(img, bg).convert("L")
    mask = diff.point(lambda p: 255 if p > 30 else 0)
    bbox = mask.getbbox()
    return img.crop(bbox) if bbox else img

def feathered_rgba(img, feather_frac=0.12):
    """Convierte un parche opaco en RGBA con alpha difuminado en los bordes.

    El alpha se deriva del propio contenido (mask de diferencia con el fondo)
    y se suaviza con blur para que el borde del parche se funda con el lienzo
    en vez de mostrar un rectángulo duro (causa del aspecto de collage).
    """
    from PIL import Image, ImageChops, ImageFilter
    bg = Image.new("RGB", img.size, img.getpixel((5, 5)))
    diff = ImageChops.difference(img, bg).convert("L")
    mask = diff.point(lambda p: 255 if p > 30 else 0)
    # Expande un poco el mask (rellena huecos internos) y lo difumina.
    feather = max(4, int(feather_frac * min(img.size)))
    mask = mask.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(feather))
    out = img.convert("RGBA")
    out.putalpha(mask)
    return out

def paste_blend(canvas, img, cx, cy):
    """Pega un parche RGBA centrado en (cx, cy) con fusión alfa (sin bordes duros)."""
    x, y = int(cx - img.width / 2), int(cy - img.height / 2)
    canvas.paste(img, (x, y), img)

def compose_local(picks: dict, out: Path, seed: Path | None) -> None:
    from PIL import Image
    tpl = load_template()
    W, H = tpl["canvas"]["width"], tpl["canvas"]["height"]
    canvas = Image.new("RGBA", (W, H), (24, 24, 28, 255))
    if seed:
        s = Image.open(seed).convert("RGBA")
        s.thumbnail((W, H), Image.LANCZOS)
        paste_blend(canvas, s, W / 2, H / 2)
    layers = []
    for cat, idx in picks.items():
        spec = tpl["parts"].get(cat, {})
        z = spec.get("z", 3)
        img = crop_content(Image.open(resolve(cat, idx)))
        target_w = max(8, int(SIZE_FRAC.get(cat, 0.15) * W))
        target_h = max(8, int(target_w * img.height / img.width))
        img = img.resize((target_w, target_h), Image.LANCZOS)
        img = feathered_rgba(img)
        layers.append((z, cat, img, spec))
    for z, cat, img, spec in sorted(layers, key=lambda t: t[0]):
        pos = spec.get("position", {})
        if isinstance(pos, dict) and "left" in pos:
            paste_blend(canvas, img, pos["left"]["cx"] * W, pos["left"]["cy"] * H)
        elif isinstance(pos, dict) and "cx" in pos:
            paste_blend(canvas, img, pos["cx"] * W, pos["cy"] * H)
        else:
            paste_blend(canvas, img, W / 2, H / 2)
    out = out.resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(out)
    print(f"[ok] preview compuesto {canvas.width}x{canvas.height} -> {out} (partes: {', '.join(sorted(picks))})")

def prompt_agy(picks: dict, seed: Path | None) -> str:
    refs = ", ".join(f"{cat}={resolve(cat, idx)}" for cat, idx in sorted(picks.items()))
    seed_ref = str(seed) if seed else "la foto de identidad de referencia"
    return (
        "Compose a photorealistic avatar using the identity seed "
        f"{seed_ref} and these EXACT part images: {refs}. "
        "Preserve ALL facial identity from the seed (face shape, eyes, eyebrows, nose, "
        "mouth/lips, ears, freckles, facial hair, gender, hair, skin type) but swap in the "
        "selected variant images exactly as provided. Portrait 3:4, 864x1152 PNG."
    )

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--pick", action="append", required=True, help="tipo=NN (repetible)")
    ap.add_argument("--preview", help="ruta del preview PNG (modo local)")
    ap.add_argument("--seed", help="foto de identidad (DNI)")
    ap.add_argument("--prompt-only", action="store_true", help="solo imprime el prompt agy")
    args = ap.parse_args()
    picks = {}
    for p in args.pick:
        cat, _, idx = p.partition("=")
        picks[cat] = idx
    if args.prompt_only:
        print(prompt_agy(picks, Path(args.seed) if args.seed else None))
        return
    if not args.preview:
        sys.exit("[error] indica --preview o --prompt-only")
    compose_local(picks, Path(args.preview), Path(args.seed) if args.seed else None)

if __name__ == "__main__":
    main()