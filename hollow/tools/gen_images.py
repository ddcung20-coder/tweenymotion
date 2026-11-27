#!/usr/bin/env python3
"""Generate the game's photo assets from tools/images.json into img/.

Usage: python3 tools/gen_images.py [--only id1,id2] [--force]
Uses the Pollinations image API (key injected by the network proxy).
"""
import io, json, os, sys, time, urllib.parse, urllib.request
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "img")
MODEL = os.environ.get("IMG_MODEL", "zimage")

def fetch(url, tries=6):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "hollow-asset-builder"})
            with urllib.request.urlopen(req, timeout=180) as r:
                data = r.read()
                if r.status == 200 and data[:2] in (b"\xff\xd8", b"\x89P", b"RI"):
                    return data
                last = f"status {r.status} {data[:200]!r}"
        except urllib.error.HTTPError as e:
            body = e.read()[:300]
            last = f"HTTP {e.code} {body!r}"
            if e.code in (401, 402, 403):
                raise RuntimeError(last)
        except Exception as e:  # network hiccup
            last = repr(e)
        time.sleep(8 + i * 6)
    raise RuntimeError(last)

def main():
    spec = json.load(open(os.path.join(HERE, "images.json")))
    only = None
    force = "--force" in sys.argv
    if "--only" in sys.argv:
        only = set(sys.argv[sys.argv.index("--only") + 1].split(","))
    os.makedirs(OUT, exist_ok=True)
    ok = fail = 0
    for key, it in spec.items():
        if key.startswith("_") or (only and key not in only):
            continue
        dest = os.path.join(OUT, key + ".jpg")
        if os.path.exists(dest) and not force:
            continue
        style = spec["_style_avatar"] if it.get("av") else spec["_style_post"]
        prompt = it["p"] + ", " + style
        q = urllib.parse.urlencode({"model": MODEL, "width": it["w"], "height": it["h"],
                                    "seed": abs(hash(key)) % 100000, "nologo": "true"})
        url = "https://gen.pollinations.ai/image/" + urllib.parse.quote(prompt) + "?" + q
        try:
            data = fetch(url)
        except RuntimeError as e:
            print("FAIL", key, e, flush=True)
            fail += 1
            if "402" in str(e) or "401" in str(e):
                print("Stopping: key budget/auth problem.")
                break
            continue
        im = Image.open(io.BytesIO(data)).convert("RGB")
        W, H = im.size
        im = im.crop((0, 0, W - int(W * 0.045), H - int(H * 0.045)))  # trim corner mark
        im.thumbnail((it["w"], it["h"]))
        im.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
        ok += 1
        print("ok", key, os.path.getsize(dest) // 1024, "KB", flush=True)
    print(f"done ok={ok} fail={fail}")
    derive()

def derive():
    """Square-crop avatars from post photos (saves generation budget)."""
    spec = json.load(open(os.path.join(HERE, "images.json")))
    for av, src in spec.get("_derived", {}).items():
        s = os.path.join(OUT, src + ".jpg")
        if not os.path.exists(s):
            continue
        im = Image.open(s)
        w, h = im.size
        side = min(w, h)
        im = im.crop(((w - side) // 2, (h - side) // 2, (w + side) // 2, (h + side) // 2)).resize((384, 384))
        im.save(os.path.join(OUT, av + ".jpg"), "JPEG", quality=82, optimize=True)

if __name__ == "__main__":
    derive() if "--derive" in sys.argv else main()
