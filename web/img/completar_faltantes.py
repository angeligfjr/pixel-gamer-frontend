import os, urllib.request, urllib.parse, json, ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# Solo descargamos los archivos que NO existen o pesan menos de 4KB
faltantes = {
    "xss.jpg": ["https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=700&q=80"],
    "i5-14600kf.jpg": ["https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=700&q=80"],
    "i7-14700f.jpg": ["https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=700&q=80"],
    "rtx-4060.jpg": ["https://images.unsplash.com/photo-1591488320449-011701bb6704?w=700&q=80"],
    "rtx-4070s.jpg": ["https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=700&q=80"],
    "rx-7600.jpg": ["https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "rx-7800xt.jpg": ["https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "mb-b550.jpg": ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80"],
    "mb-b650.jpg": ["https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "mb-z790.jpg": ["https://images.pexels.com/photos/3520694/pexels-photo-3520694.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "ssd-1tb.jpg": ["https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=700&q=80"],
    "ssd-2tb.jpg": ["https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "hdd-2tb.jpg": ["https://images.pexels.com/photos/117729/pexels-photo-117729.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "mon-24.jpg": ["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700&q=80"],
    "mon-27.jpg": ["https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "mon-34c.jpg": ["https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=700"],
    "tecl-red.jpg": ["https://images.unsplash.com/photo-1595225476474-87563907a212?w=700&q=80"],
    "tecl-tkl.jpg": ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80"],
    "mouse-pro.jpg": ["https://images.unsplash.com/photo-1527814050087-3793815479db?w=700&q=80"],
    "aud-71.jpg": ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=700&q=80"],
    "caratula-forza.jpg": ["https://images.unsplash.com/photo-1511512578047-dfb367046420?w=700&q=80"],
    "caratula-gow.jpg": ["https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=80"],
}

# Terminos de respaldo en Wikimedia por si alguna URL directa falla
wiki_backup = {
    "xss.jpg": "Xbox Series S",
    "i5-14600kf.jpg": "Intel Core i5",
    "i7-14700f.jpg": "Intel Core i7",
    "rtx-4060.jpg": "GeForce RTX",
    "rtx-4070s.jpg": "Graphics card",
    "rx-7600.jpg": "Radeon",
    "rx-7800xt.jpg": "Video card",
    "mb-b550.jpg": "Motherboard",
    "mb-b650.jpg": "Computer motherboard",
    "mb-z790.jpg": "ATX motherboard",
    "ssd-1tb.jpg": "Solid-state drive",
    "ssd-2tb.jpg": "NVMe",
    "hdd-2tb.jpg": "Hard disk drive",
    "mon-24.jpg": "Computer monitor",
    "mon-27.jpg": "LCD monitor",
    "mon-34c.jpg": "Ultrawide",
    "tecl-red.jpg": "Computer keyboard",
    "tecl-tkl.jpg": "Mechanical keyboard",
    "mouse-pro.jpg": "Computer mouse",
    "aud-71.jpg": "Headphones",
    "caratula-forza.jpg": "Racing video game",
    "caratula-gow.jpg": "God of War",
}

def bajar_url(url, destino):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
        data = r.read()
        if len(data) > 4000:
            with open(destino, "wb") as f:
                f.write(data)
            return True
    return False

for archivo, urls in faltantes.items():
    if os.path.exists(archivo) and os.path.getsize(archivo) > 4000:
        print(f"[EXISTE] {archivo}")
        continue
    ok = False
    for u in urls:
        try:
            if bajar_url(u, archivo):
                print(f"[OK] {archivo}")
                ok = True
                break
        except Exception:
            pass
    if not ok and archivo in wiki_backup:
        try:
            q = urllib.parse.quote(wiki_backup[archivo])
            api = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+{q}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json"
            req = urllib.request.Request(api, headers={"User-Agent": "PixelGamerApp/1.0"})
            with urllib.request.urlopen(req, timeout=12, context=ctx) as resp:
                pages = json.loads(resp.read().decode("utf-8")).get("query", {}).get("pages", {})
                for pid in pages:
                    ii = pages[pid].get("imageinfo", [{}])[0]
                    u2 = ii.get("thumburl") or ii.get("url")
                    if u2 and bajar_url(u2, archivo):
                        print(f"[OK-WIKI] {archivo}")
                        ok = True
                        break
        except Exception:
            pass
    if not ok:
        print(f"[PENDIENTE] {archivo}")
