import os, urllib.request, urllib.parse, json, ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

restantes = {
    "mb-z790.jpg": ["motherboard ATX", "computer motherboard", "mainboard"],
    "ssd-1tb.jpg": ["SSD", "solid state drive", "flash memory"],
    "ssd-2tb.jpg": ["NVMe", "SSD drive", "memory module"],
    "hdd-2tb.jpg": ["hard disk", "hard drive", "SATA drive"],
    "mon-24.jpg": ["computer monitor", "desktop monitor", "display screen"],
    "mon-27.jpg": ["LCD monitor", "flat screen monitor", "computer display"],
    "mon-34c.jpg": ["ultrawide", "wide monitor", "gaming screen"],
    "caratula-halo.jpg": ["Halo Infinite", "Halo video game", "Master Chief"],
    "caratula-forza.jpg": ["Forza Horizon", "Forza racing", "racing game Xbox"],
    "caratula-spider.jpg": ["Spider-Man video game", "Spider-Man PS4", "Spider-Man game"],
    "caratula-gow.jpg": ["God of War", "God of War game", "Kratos"]
}

def buscar(archivo, terminos):
    for t in terminos:
        try:
            q = urllib.parse.quote(t)
            url = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+{q}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json"
            req = urllib.request.Request(url, headers={"User-Agent": "PixelGamerApp/1.0"})
            with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
                pages = json.loads(r.read().decode("utf-8")).get("query", {}).get("pages", {})
                for pid in pages:
                    ii = pages[pid].get("imageinfo", [{}])[0]
                    u = ii.get("thumburl") or ii.get("url")
                    if not u:
                        continue
                    req_i = urllib.request.Request(u, headers={"User-Agent": "PixelGamerApp/1.0"})
                    with urllib.request.urlopen(req_i, timeout=15, context=ctx) as ri:
                        raw = ri.read()
                        if len(raw) > 5000:
                            with open(archivo, "wb") as f:
                                f.write(raw)
                            print(f"[OK] {archivo} <- {t} ({len(raw)} bytes)")
                            return True
        except Exception:
            pass
    print(f"[SIN FOTO] {archivo}")
    return False

for fname, qlist in restantes.items():
    buscar(fname, qlist)
