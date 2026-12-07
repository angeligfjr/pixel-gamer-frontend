import os, urllib.request, urllib.parse, json, ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# Borramos solo los 4 que salieron mal
for f in ["xss.jpg", "mon-24.jpg", "mon-27.jpg", "mon-34c.jpg"]:
    if os.path.exists(f):
        os.remove(f)

# URLs directas confiables + respaldo en Wikimedia
descargas = {
    "xss.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&q=80",
            "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["Xbox Series S", "Xbox Series X and Series S"]
    },
    "mon-24.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
            "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["LCD monitor", "desktop monitor"]
    },
    "mon-27.jpg": {
        "urls": [
            "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80"
        ],
        "wiki": ["flat panel display", "computer screen"]
    },
    "mon-34c.jpg": {
        "urls": [
            "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80"
        ],
        "wiki": ["gaming setup monitor", "dual monitor setup"]
    },
    "ctrl-xbox-colab.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=800&q=80",
            "https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["Xbox controller", "wireless gamepad"]
    },
    "ctrl-ps-dualsense.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80",
            "https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        "wiki": ["DualSense", "PlayStation controller"]
    },
    "ctrl-ps-edicion.jpg": {
        "urls": [
            "https://images.pexels.com/photos/275033/pexels-photo-275033.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.unsplash.com/photo-1592840496694-26d035ef52b3?w=800&q=80"
        ],
        "wiki": ["DualShock", "gamepad controller"]
    }
}

def guardar_bytes(destino, data):
    if len(data) > 5000 and not data.lstrip().startswith(b"<"):
        with open(destino, "wb") as f:
            f.write(data)
        return True
    return False

for archivo, cfg in descargas.items():
    ok = False
    for u in cfg["urls"]:
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
                if guardar_bytes(archivo, r.read()):
                    print(f"[OK-URL] {archivo}")
                    ok = True
                    break
        except Exception:
            pass
    if not ok:
        for term in cfg["wiki"]:
            try:
                q = urllib.parse.quote(term)
                api = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+{q}&gsrnamespace=6&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json"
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
                            if guardar_bytes(archivo, ri.read()):
                                print(f"[OK-WIKI] {archivo} <- {term}")
                                ok = True
                                break
                if ok:
                    break
            except Exception:
                pass
    if not ok:
        print(f"[REVISAR] {archivo}")
