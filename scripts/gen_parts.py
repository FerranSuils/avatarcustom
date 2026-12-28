#!/usr/bin/env python3
"""Genera 24 variantes por categoría de partes faciales via agy, con reintentos."""
import os, sys, time, subprocess

BASE = "/home/ferran/avatarcustom/assets/parts"
STYLE = ("isolated close-up on neutral light-gray background, centered, "
         "photorealistic, even soft lighting, 1024x1024 PNG, no text, no watermark")

VARIANTS = {
 "eyebrows": [
  "thick bushy natural eyebrows","thin narrow eyebrows","straight flat eyebrows","strongly arched eyebrows",
  "sparse thin natural eyebrows","dark black eyebrows","dark brown eyebrows","light brown eyebrows",
  "blonde eyebrows","gray elderly eyebrows","one raised arched eyebrow","low close-to-eye eyebrows",
  "high far-from-eye eyebrows","groomed shaped eyebrows","messy unruly eyebrows","asymmetric eyebrows one higher",
  "short thin eyebrows","long drooping-end eyebrows","eyebrows with a small scar through them","very light barely visible eyebrows",
  "over-plucked thin arched eyebrows","thick nearly connected unibrow-style eyebrows","curved rounded eyebrows","eyebrows with visible individual hair texture"],
 "nose": [
  "straight refined nose","aquiline hooked nose","bulbous round-tip nose","upturned snub nose",
  "drooping tip nose","wide bridge nose","narrow thin nose","button nose",
  "greek straight nose","roman prominent bridge nose","flat low bridge nose","nose with dorsal hump bump",
  "nose with wide nostrils","nose with thin narrow nostrils","deviated septum nose","large nose",
  "small nose","nose with visible skin pores","nose with freckles on bridge","nose with small scar on bridge",
  "fleshy thick nose","sharp pointed nose","nose with asymmetric nostrils","nose with creases at tip"],
 "mouth": [
  "thin lips mouth","full lips mouth","wide mouth","narrow mouth",
  "downturned mouth corners","upturned smiling mouth corners","asymmetric lips","darker lip pigmentation",
  "pale lips","dry chapped lips","visible vertical lip lines","slightly open mouth showing teeth",
  "closed neutral mouth","prominent cupid's bow lips","faint lips","mole above upper lip",
  "small scar on lower lip","fuller lower lip","fuller upper lip","mouth with smile lines at corners",
  "pursed pursed lips","sun-damaged lips","deep nasolabial fold beside mouth","natural unretouched lip texture"],
 "ears": [
  "large ears","small ears","protruding sticking-out ears","ears close to head",
  "pointed upper helix ears","prominent lobe ears","attached lobe ears","free lobe ears",
  "pierced ear holes no jewelry","asymmetric ears one larger","prominent helix ears","wide ears",
  "long elongated ears","rounded ears","sharp angular ears","wrinkled texture ears",
  "folded upper helix ears","darwin tubercle small bump on ear","smooth simple ear","ear with visible skin pores",
  "darker pigmented concha ear","translucent light ear","large lobe ear","small tight lobe ear"],
 "skin": [
  "smooth even skin","visible pores skin","aged wrinkled skin","sun-damaged skin",
  "oily shiny skin","dry flaky skin","skin with moles","skin with acne scars",
  "light freckles skin","heavy freckles skin","skin with small scar","aged sagging skin",
  "rosacea redness skin","fair pale skin","olive toned skin","dark brown skin",
  "very dark skin","freckles and moles combination skin","acne-prone skin with blemishes","weathered textured skin",
  "uneven skin tone","fine lines aging skin","young smooth skin","skin with birthmark"],
 "hair": [
  "bald head","very short buzz cut","short cropped hair","short wavy hair",
  "medium-length straight hair","medium-length wavy hair","medium-length curly hair","long straight hair",
  "long wavy hair","long curly hair","ponytail hair","bun hairstyle",
  "pixie cut","afro hair","dreadlocks","braids hairstyle",
  "cornrows","mohawk","comb-over slicked hair","side-part neat hair",
  "messy unkempt hair","gray elderly hair","white hair","receding hairline balding"],
 "facial_hair": [
  "clean-shaven no facial hair","light stubble","heavy stubble","short boxed beard",
  "medium beard","long beard","goatee","mustache only",
  "circle beard","soul patch","chin-strap beard","van dyke beard",
  "patchy beard","gray beard","blonde beard","red beard",
  "sparse thin beard","thick full beard","trimmed groomed beard","unkempt messy beard",
  "braided beard","forked split beard","thin pencil mustache","full natural beard with skin texture"],
 "face_shape": [
  "oval face shape","round face","square face","heart-shaped face",
  "oblong face","diamond face","triangle face","angular jaw",
  "soft jaw","prominent cheekbones","high cheekbones","wide cheekbones",
  "pointed chin","square chin","round chin","cleft chin",
  "double chin","gaunt sunken cheeks","full plump cheeks","wide jaw",
  "narrow tapered face","asymmetric face shape","long straight jawline","soft baby face"],
 "gender": [
  "masculine young face","masculine middle-aged face","masculine elderly face","masculine strong jaw face",
  "masculine soft jaw face","masculine rugged face","masculine clean face","masculine mature face",
  "feminine young face","feminine middle-aged face","feminine elderly face","feminine soft features face",
  "feminine defined cheekbones face","feminine round face","feminine mature face","feminine delicate face",
  "androgynous young face","androgynous middle-aged face","androgynous elderly face","androgynous soft face",
  "androgynous defined face","androgynous mature face","androgynous neutral face","androgynous balanced face"],
}

def run_batch(cat, start, descs, attempts=4):
    n = len(descs)
    listing = "\n".join(f"{start+i}. {d}" for i, d in enumerate(descs))
    names = ", ".join(f"variant-{start+i:02d}.png" for i in range(n))
    prompt = (f"Generate {n} separate images of a realistic human {cat}, {STYLE}. "
              f"Each image shows only the {cat}, no other facial parts, no hair covering them.\n"
              f"{listing}\nSave the {n} PNG files into {BASE}/{cat}/ named {names} in that exact order.")
    for a in range(1, attempts+1):
        r = subprocess.run(
            ["agy", "-p", prompt, "--dangerously-skip-permissions"],
            env={**os.environ, "AGY_CLI_FORCE_FILE_TOKEN_STORAGE": "1"},
            capture_output=True, text=True, timeout=590)
        have = sum(1 for i in range(start, start+n)
                   if os.path.exists(f"{BASE}/{cat}/variant-{i:02d}.png"))
        if have == n:
            return True
        print(f"[{cat}] intento {a}: {have}/{n} OK", flush=True)
        time.sleep(20)
    return False

def main():
    cat = sys.argv[1]
    ok = True
    for bstart in (1, 9, 17):
        descs = VARIANTS[cat][bstart-1:bstart+7]
        ok = run_batch(cat, bstart, descs) and ok
        if not ok:
            break
    total = sum(1 for f in os.listdir(f"{BASE}/{cat}") if f.endswith(".png"))
    print(f"[{cat}] FINAL: {total}/24", flush=True)

if __name__ == "__main__":
    main()