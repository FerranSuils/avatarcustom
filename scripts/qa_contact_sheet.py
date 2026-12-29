#!/usr/bin/env python3
"""QA: valida todas las variantes existentes y produce una hoja de contactos por categoría.

Uso: .venv/bin/python scripts/qa_contact_sheet.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
PARTS = ROOT / "assets" / "parts"
OUT = ROOT / "assets" / "qa"

def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    summary = {}
    for cat_dir in sorted(PARTS.iterdir()):
        if not cat_dir.is_dir():
            continue
        variants = sorted(cat_dir.glob("variant-*.png"))
        issues = []
        for v in variants:
            try:
                with Image.open(v) as im:
                    im.verify()
                with Image.open(v) as im:
                    if im.mode != "RGB":
                        issues.append(f"{v.name}: modo {im.mode}")
                    if im.width != 1024 or im.height != 1024:
                        issues.append(f"{v.name}: tamaño {im.width}x{im.height}")
                    if v.stat().st_size < 10_000:
                        issues.append(f"{v.name}: <10KB")
            except Exception as e:
                issues.append(f"{v.name}: {e}")
        summary[cat_dir.name] = {"count": len(variants), "issues": issues}
        if not variants:
            continue
        # hoja de contactos: mosaico 6x4 con miniaturas 256px
        thumb = 256
        cols = min(6, len(variants))
        rows = (len(variants) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * thumb, rows * (thumb + 24)), (20, 20, 24))
        draw = ImageDraw.Draw(sheet)
        for i, v in enumerate(variants):
            with Image.open(v) as im:
                im = im.convert("RGB").resize((thumb, thumb), Image.LANCZOS)
                x = (i % cols) * thumb
                y = (i // cols) * (thumb + 24)
                sheet.paste(im, (x, y))
                draw.text((x + 4, y + thumb + 4), v.stem, fill=(220, 220, 220))
        out = OUT / f"sheet-{cat_dir.name}.png"
        sheet.save(out)
        print(f"[ok] {cat_dir.name}: {len(variants)} variantes, issues={len(issues)} -> {out}")
        for it in issues:
            print(f"     - {it}")
    print(f"\nTOTAL: {sum(s['count'] for s in summary.values())} variantes validadas")

if __name__ == "__main__":
    main()