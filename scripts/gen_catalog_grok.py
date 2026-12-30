#!/usr/bin/env python3
"""Genera un catálogo de retratos fotorrealistas con Grok CLI y actualiza assets/avatars/manifest.json.

Reutiliza el patrón secuencial con protección de cuota de scripts/gen_parts_grok.py:
  python3 scripts/gen_catalog_grok.py --count 12
"""
import argparse
import hashlib
import json
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTS_DIR = ROOT / "assets" / "parts"
AVATARS_DIR = ROOT / "assets" / "avatars"
MANIFEST_PATH = AVATARS_DIR / "manifest.json"

CATS = [
    "face_shape", "skin", "eyes", "eyebrows", "nose",
    "mouth", "hair", "facial_hair", "ears", "gender",
]


def pick_idx(seed: str, cat: str, count: int = 24) -> int:
    digest = hashlib.sha256(f"real|{seed}|{cat}".encode("utf-8")).digest()
    return int.from_bytes(digest[:4], "big") % count


def traits_for_seed(seed: str) -> dict[str, int]:
    t = {cat: pick_idx(seed, cat, 24) for cat in CATS}
    # Evitar barba en rostros femeninos (gender 8..15)
    if 8 <= t["gender"] <= 15:
        t["facial_hair"] = 0
    return t


def build_prompt(out_path: Path, seed: str, traits: dict[str, int]) -> str:
    refs = []
    for cat in CATS:
        if cat == "facial_hair" and traits[cat] == 0:
            continue
        part_file = PARTS_DIR / cat / f"variant-{traits[cat] + 1:02d}.png"
        refs.append(f"{cat}={part_file}")
    refs_str = ", ".join(refs)
    return (
        f"Generate a single cohesive, hyper-realistic studio ID portrait (864x1152 PNG, 3:4 aspect, "
        f"neutral studio gray background, natural soft studio lighting, head and shoulders with casual dark shirt) "
        f"for seed '{seed}' combining these exact facial feature references from disk: {refs_str}. "
        f"Blend all features seamlessly into one real human photograph with zero collage seams, no text, no watermark. "
        f"Save the final 864x1152 RGB PNG to {out_path}."
    )


def load_manifest() -> dict:
    if MANIFEST_PATH.exists():
        return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    return {"schema": 1, "description": "Catálogo de avatares fotorrealistas pregenerados con Grok AI.", "avatars": []}


def save_manifest(data: dict) -> None:
    AVATARS_DIR.mkdir(parents=True, exist_ok=True)
    MANIFEST_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def run_grok(prompt: str, grok_bin: str, timeout: int) -> None:
    # Compatible con grok v2 (`grok agent --always-approve -p`) y v1 (`grok --always-approve -p`).
    help_out = subprocess.run([grok_bin, "agent", "--help"], capture_output=True, text=True)
    if "-p" in (help_out.stdout + help_out.stderr):
        cmd = [grok_bin, "agent", "--always-approve", "-p", prompt]
    else:
        cmd = [grok_bin, "--always-approve", "-p", prompt]
    subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)


def main() -> None:
    ap = argparse.ArgumentParser(description="Genera retratos del catálogo Grok en assets/avatars/")
    ap.add_argument("--count", type=int, default=12, help="Número de retratos nuevos a generar")
    ap.add_argument("--seeds", nargs="*", help="Seeds explícitos opcionales")
    ap.add_argument("--sleep", type=int, default=15, help="Pausa entre generaciones (protección cuota)")
    ap.add_argument("--attempts", type=int, default=3, help="Intentos máximos por retrato")
    ap.add_argument("--dry-run", action="store_true", help="Muestra prompts sin invocar Grok")
    args = ap.parse_args()

    grok_bin = shutil.which("grok") or str(Path.home() / ".local" / "bin" / "grok")
    manifest = load_manifest()
    existing_ids = {a["id"] for a in manifest.get("avatars", [])}

    default_seeds = [
        "Suils", "Felix", "Aneka", "Milo", "Luna", "Mateo", "Lucia", "Hugo",
        "Sofia", "Leo", "Valeria", "Daniel", "Alba", "Pablo", "Elena", "Adri",
        "Nora", "Marco", "vega", "Alex", "Clara", "Gael", "Irene", "Bruno",
    ]
    seeds = args.seeds if args.seeds else default_seeds

    created = 0
    for seed in seeds:
        if created >= args.count:
            break
        slug = f"grok-{seed.lower().replace(' ', '-')}"
        if slug in existing_ids:
            continue
        out_file = f"{slug}-recomposed.png"
        out_path = AVATARS_DIR / out_file
        traits = traits_for_seed(seed)
        prompt = build_prompt(out_path, seed, traits)

        if args.dry_run:
            print(f"[dry-run] {slug} -> {out_file}\n  {prompt}\n")
            created += 1
            continue

        ok = False
        for attempt in range(1, args.attempts + 1):
            print(f"[{slug}] intento {attempt}/{args.attempts}...", flush=True)
            try:
                run_grok(prompt, grok_bin, timeout=590)
            except subprocess.TimeoutExpired:
                pass
            if out_path.exists() and out_path.stat().st_size > 50_000:
                ok = True
                break
            time.sleep(args.sleep)

        if not ok:
            print(f"[warn] no se generó {out_file}, continuando...", file=sys.stderr)
            continue

        manifest.setdefault("avatars", []).append({
            "id": slug,
            "file": out_file,
            "name": f"Grok · {seed}",
            "aliases": [seed.lower(), slug],
            "traits": traits,
        })
        existing_ids.add(slug)
        save_manifest(manifest)
        created += 1
        print(f"[ok] {out_file} registrado ({created}/{args.count})", flush=True)
        if created < args.count:
            time.sleep(args.sleep)


if __name__ == "__main__":
    main()
