#!/usr/bin/env python3
"""Compone un avatar combinando seed (foto DNI) + variantes elegidas de la biblioteca.

Estrategia:
  1) Modo local (PIL): valida anclajes/z-order y produce un preview compositado
     (útil para QA; la versión fotorrealista final se genera vía agy).
  2) Modo agy: imprime el prompt de composición multi-imagen (seed + partes exactas).

Uso:
  .venv/bin/python scripts/compose_avatar.py --pick eyes=07 nose=03 mouth=12 \
      [--preview assets/avatars/preview.png] [--prompt-only]
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTS = ROOT / "assets" / "parts"

def load_template():
    return json.loads((PARTS / "face-template.json").read_text())

def resolve(cat: str, idx: str) -> Path:
    p = PARTS / cat / f"variant-{int(idx):02d}.png"
    if not p.exists():
        sys.exit(f"[error] falta la variante: {p.relative(ROOT)}")
    return p

def compose_local(picks: dict, out: Path, seed: Path | None) -> None:
    from PIL import Image
    tpl = load_template()
    W, H = tpl["canvas"]["width"], tpl["canvas"]["height"]
    canvas = Image.new("RGB", (W, H), (24, 24, 28))
    layers = []
    for cat, idx in picks.items():
        pos = tpl["parts"].get(cat, {}).get("position")
        z = tpl["parts"].get(cat, {}).get("z", 3)
        img = Image.open(resolve(cat, idx)).convert("RGB")
        # agy genera 1024x1024; se escala al lienzo manteniendo aspecto
        img.thumbnail((W, H), Image.LANCZOS)
        layers.append((z, cat, img, pos))
    # orden por z; las capas "pair" se colocan a izquierda y derecha
    for z, cat, img, pos in sorted(layers, key=lambda t: t[0]):
        if isinstance(pos, dict) and "left" in pos:
            for side in ("left", "right"):
                cx, cy = pos[side]["cx"] * W, pos[side]["cy"] * H
                canvas.paste(img, (int(cx - img.width / 2), int(cy - img.height / 2)))
        elif isinstance(pos, dict):
            cx, cy = pos["cx"] * W, pos["cy"] * H
            canvas.paste(img, (int(cx - img.width / 2), int(cy - img.height / 2)))
    out = out.resolve()
    if seed:
        print(f"[info] seed de identidad (referencia para QA visual): {seed}")
    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out)
    print(f"[ok] preview compuesto {canvas.width}x{canvas.height} -> {out}")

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