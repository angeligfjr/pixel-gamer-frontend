import os, urllib.request, urllib.parse, json, ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# Solo borramos las que salieron mal o genéricas (NO tocamos ps5.jpg, ps4.jpg, ps3.jpg, xbox-series.jpg, xox.jpg, xos.jpg, xof.jpg, x360.jpg, r5-5600x.jpg, r7-7800x3d.jpg, tecl-red.jpg, tecl-tkl.jpg, mouse-pro.jpg, aud-71.jpg)
malas = [
    "xss.jpg",
    "i5-14600kf.jpg", "i7-14700f.jpg",
    "rtx-4060.jpg", "rtx-4070s.jpg", "rx-7600.jpg", "rx-7800xt.jpg",
    "mb-b550.jpg", "mb-b650.jpg", "mb-z790.jpg",
    "ssd-1tb.jpg", "ssd-2tb.jpg", "hdd-2tb.jpg",
    "mon-24.jpg", "mon-27.jpg", "mon-34c.jpg",
    "caratula-halo.jpg", "caratula-forza.jpg", "caratula-spider.jpg", "caratula-gow.jpg"
]
for m in malas:
    if os.path.exists(m):
        os.remove(m)

consultas_exactas = {
    "xss.jpg": ["Xbox Series S white", "Xbox Series S"],
    "i5-14600kf.jpg": ["Intel Core i5 processor", "Intel Core i5"],
    "i7-14700f.jpg": ["Intel Core i7 processor", "Intel Core i7"],
    "rtx-4060.jpg": ["GeForce RTX graphics card", "Nvidia GeForce RTX"],
    "rtx-4070s.jpg": ["Nvidia GeForce graphics card", "GPU graphics card"],
    "rx-7600.jpg": ["AMD Radeon graphics card", "Radeon RX"],
    "rx-7800xt.jpg": ["AMD Radeon RX", "Radeon video card"],
    "mb-b550.jpg": ["AMD B550 motherboard", "B550 motherboard"],
    "mb-b650.jpg": ["B650 motherboard", "AM5 motherboard"],
    "mb-z790.jpg": ["Z790 motherboard", "LGA 1700 motherboard"],
    "ssd-1tb.jpg": ["M.2 SSD", "NVMe SSD"],
    "ssd-2tb.jpg": ["NVMe solid state drive", "solid state drive M.2"],
    "hdd-2tb.jpg": ["3.5 hard disk drive", "hard disk drive"],
    "mon-24.jpg": ["computer monitor", "LCD monitor"],
    "mon-27.jpg": ["widescreen monitor", "IPS monitor"],
    "mon-34c.jpg": ["curved monitor", "ultrawide monitor"],
    "caratula-halo.jpg": ["Halo Infinite"],
    "caratula-forza.jpg": ["Forza Horizon 5"],
    "caratula-spider.jpg": ["Spider-Man PlayStation", "Spider-Man PS4"],
    "caratula-gow.jpg": ["God of War Ragnarok", "God of War Ragnarök"]
}

def bajar(archivo, lista_q):
    for term in lista_q:
        try:
            q = urllib.parse.quote(term)
            url = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+{q}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json"
            req = urllib.request.Request(url, headers={"User-Agent": "PixelGamerApp/1.0"})
            with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
                pages = json.loads(r.read().decode("utf-8")).get("query", {}).get("pages", {})
                for pid in pages:
                    ii = pages[pid].get("imageinfo", [{}])[0]
                    u = ii.get("thumburl") or ii.get("url")
                    if not u:
                        continue
                    req_img = urllib.request.Request(u, headers={"User-Agent": "PixelGamerApp/1.0"})
                    with urllib.request.urlopen(req_img, timeout=15, context=ctx) as ri:
                        raw = ri.read()
                        if len(raw) > 5000:
                            with open(archivo, "wb") as f:
                                f.write(raw)
                            print(f"[OK] {archivo} <- {term} ({len(raw)} bytes)")
                            return True
        except Exception:
            pass
    print(f"[SIN FOTO] {archivo}")
    return False

for fname, qlist in consultas_exactas.items():
    bajar(fname, qlist)
