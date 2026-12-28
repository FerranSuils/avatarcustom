#!/usr/bin/env python3
"""Genera manifest.json por categoría a partir de los PNG existentes y face-template.json.

Uso: .venv/bin/python scripts/make_manifests.py [categoria ...]  (sin args = todas)
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTS = ROOT / "assets" / "parts"

def main() -> None:
    template = json.loads((PARTS / "face-template.json").read_text())
    categories = sys.argv[1:] or sorted(
        p.name for p in PARTS.iterdir() if p.is_dir() and p.name != "__pycache__"
    )
    for cat in categories:
        d = PARTS / cat
        if not d.is_dir():
            print(f"[skip] {cat}: no existe")
            continue
        meta = template["parts"].get(cat, {})
        entries = []
        for png in sorted(d.glob("*.png")):
            if png.name == "manifest.json":
                continue
            entries.append({
                "file": png.name,
                "index": png.stem.split("-")[-1],
                "type": cat,
                "position": meta.get("position"),
                "z": meta.get("z"),
                "bytes": png.stat().st_size,
            })
        out = d / "manifest.json"
        out.write_text(json.dumps({
            "type": cat,
            "count": len(entries),
            "expected": 24,
            "position": meta.get("position"),
            "z": meta.get("z"),
            "variants": entries,
        }, indent=2, ensure_ascii=False) + "\n")
        print(f"[ok] {cat}: {len(entries)}/24 -> {out.relative_to(ROOT)}")

if __name__ == "__main__":
    main()