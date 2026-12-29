#!/usr/bin/env python3
"""Genera las variantes pendientes via CLI de grok (secuencial, sin paralelismo)."""
import os, sys, time, subprocess

BASE = "/home/ferran/avatarcustom/assets/parts"
STYLE = ("isolated close-up on neutral light-gray background, centered, "
         "photorealistic, even soft lighting, PNG, no text, no watermark")

VARIANTS = {
 "mouth": ["thin lips mouth","full lips mouth","wide mouth","narrow mouth",
  "downturned mouth corners","upturned smiling mouth corners","asymmetric lips","darker lip pigmentation",
  "pale lips","dry chapped lips","visible vertical lip lines","slightly open mouth showing teeth",
  "closed neutral mouth","prominent cupid's bow lips","faint lips","mole above upper lip",
  "small scar on lower lip","fuller lower lip","fuller upper lip","mouth with smile lines at corners",
  "pursed pursed lips","sun-damaged lips","deep nasolabial fold beside mouth","natural unretouched lip texture"],
 "ears": ["large ears","small ears","protruding sticking-out ears","ears close to head",
  "pointed upper helix ears","prominent lobe ears","attached lobe ears","free lobe ears",
  "pierced ear holes no jewelry","asymmetric ears one larger","prominent helix ears","wide ears",
  "long elongated ears","rounded ears","sharp angular ears","wrinkled texture ears",
  "folded upper helix ears","darwin tubercle small bump on ear","smooth simple ear","ear with visible skin pores",
  "darker pigmented concha ear","translucent light ear","large lobe ear","small tight lobe ear"],
 "hair": ["bald head","very short buzz cut","short cropped hair","short wavy hair",
  "medium-length straight hair","medium-length wavy hair","medium-length curly hair","long straight hair",
  "long wavy hair","long curly hair","ponytail hair","bun hairstyle",
  "pixie cut","afro hair","dreadlocks","braids hairstyle",
  "cornrows","mohawk","comb-over slicked hair","side-part neat hair",
  "messy unkempt hair","gray elderly hair","white hair","receding hairline balding"],
 "skin": ["smooth even skin","visible pores skin","aged wrinkled skin","sun-damaged skin",
  "oily shiny skin","dry flaky skin","skin with moles","skin with acne scars",
  "light freckles skin","heavy freckles skin","skin with small scar","aged sagging skin",
  "rosacea redness skin","fair pale skin","olive toned skin","dark brown skin",
  "very dark skin","freckles and moles combination skin","acne-prone skin with blemishes","weathered textured skin",
  "uneven skin tone","fine lines aging skin","young smooth skin","skin with birthmark"],
 "face_shape": ["oval face shape","round face","square face","heart-shaped face",
  "oblong face","diamond face","triangle face","angular jaw",
  "soft jaw","prominent cheekbones","high cheekbones","wide cheekbones",
  "pointed chin","square chin","round chin","cleft chin",
  "double chin","gaunt sunken cheeks","full plump cheeks","wide jaw",
  "narrow tapered face","asymmetric face shape","long straight jawline","soft baby face"],
}

def missing(cat):
    have = set()
    for f in os.listdir(f"{BASE}/{cat}"):
        if f.startswith("variant-") and f.endswith(".png"):
            try: have.add(int(f.split("-")[1].split(".")[0]))
            except ValueError: pass
    return sorted(set(range(1, 25)) - have)

def gen_batch(cat, idxs, attempts=3):
    names = ", ".join(f"variant-{i:02d}.png" for i in idxs)
    listing = "; ".join(f"variant-{i:02d}.png: {VARIANTS[cat][i-1]}" for i in idxs)
    prompt = (f"Generate {len(idxs)} separate images of a realistic human {cat}. "
              f"{STYLE} Each image shows only the {cat} described, no other facial parts, no hair covering them.\n"
              f"Files to save into {BASE}/{cat}/ : {names}\n"
              f"Content per file: {listing}\n"
              f"Save each as PNG with exactly those filenames.")
    for a in range(1, attempts + 1):
        try:
            subprocess.run(["grok", "agent", "--always-approve", "-p", prompt],
                           capture_output=True, text=True, timeout=590)
        except subprocess.TimeoutExpired:
            pass
        ok = sum(1 for i in idxs if os.path.exists(f"{BASE}/{cat}/variant-{i:02d}.png"))
        print(f"[{cat}] intento {a}: {ok}/{len(idxs)} OK", flush=True)
        if ok == len(idxs):
            return True
        time.sleep(15)
    return False

def main():
    cats = sys.argv[1:] or ["mouth", "ears", "hair", "skin", "face_shape"]
    for cat in cats:
        pend = missing(cat)
        print(f"[{cat}] pendientes: {pend}", flush=True)
        for bstart in range(0, len(pend), 6):
            batch = pend[bstart:bstart + 6]
            gen_batch(cat, batch)
        total = sum(1 for f in os.listdir(f"{BASE}/{cat}") if f.endswith(".png"))
        print(f"[{cat}] FINAL: {total}/24", flush=True)

if __name__ == "__main__":
    main()