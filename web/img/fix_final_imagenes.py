import os, urllib.request, urllib.parse, json, ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# Borramos las que salieron mal o repetidas
for f in ["xss.jpg", "ssd-1tb.jpg", "ssd-2tb.jpg", "hdd-2tb.jpg"]:
    if os.path.exists(f):
        os.remove(f)

objetivos = {
    "xss.jpg": {
        "urls": [
            "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800&q=80"
        ],
        "wiki": ["Xbox Series S", "Xbox console"]
    },
    "ssd-1tb.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80"
        ],
        "wiki": ["Solid-state drive", "M.2"]
    },
    "ssd-2tb.jpg": {
        "urls": [
            "https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["NVMe", "Computer hardware storage"]
    },
    "hdd-2tb.jpg": {
        "urls": [
            "https://images.pexels.com/photos/117729/pexels-photo-117729.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["Hard disk drive", "HDD"]
    },
    "ctrl-xbox-starfield.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=800&q=80"
        ],
        "wiki": ["Xbox controller"]
    },
    "ctrl-xbox-camo.jpg": {
        "urls": [
            "https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["Wireless controller"]
    },
    "ctrl-ps5-spiderman.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80"
        ],
        "wiki": ["DualSense"]
    },
    "ctrl-ps5-galactic.jpg": {
        "urls": [
            "https://images.pexels.com/photos/275033/pexels-photo-275033.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["PlayStation controller"]
    },
    "caratula-halo.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80"
        ],
        "wiki": ["Halo"]
    },
    "caratula-forza.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80"
        ],
        "wiki": ["Forza"]
    },
    "caratula-spider.jpg": {
        "urls": [
            "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["Spider-Man"]
    },
    "caratula-gow.jpg": {
        "urls": [
            "https://images.pexels.com/photos/7915357/pexels-photo-7915357.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["God of War"]
    }
}

def valido(data):
    return len(data) > 5000 and not data.lstrip().startswith(b"<")

for archivo, cfg in objetivos.items():
    ok = False
    for u in cfg["urls"]:
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
                raw = r.read()
                if valido(raw):
                    with open(archivo, "wb") as f:
                        f.write(raw)
                    print(f"[OK] {archivo}")
                    ok = True
                    break
        except Exception:
            pass
    if not ok:
        for term in cfg["wiki"]:
            try:
                q = urllib.parse.quote(term)
                api = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+{q}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json"
                req = urllib.request.Request(api, headers={"User-Agent": "PixelGamerBot/1.0"})
                with urllib.request.urlopen(req, timeout=12, context=ctx) as resp:
                    pages = json.loads(resp.read().decode("utf-8")).get("query", {}).get("pages", {})
                    for pid in pages:
                        ii = pages[pid].get("imageinfo", [{}])[0]
                        u2 = ii.get("thumburl") or ii.get("url")
                        if not u2:
                            continue
                        req_i = urllib.request.Request(u2, headers={"User-Agent": "PixelGamerBot/1.0"})
                        with urllib.request.urlopen(req_i, timeout=15, context=ctx) as ri:
                            raw = ri.read()
                            if valido(raw):
                                with open(archivo, "wb") as f:
                                    f.write(raw)
                                print(f"[OK-WIKI] {archivo} <- {term}")
                                ok = True
                                break
                if ok:
                    break
            except Exception:
                pass
    if not ok:
        print(f"[PENDIENTE] {archivo}")
