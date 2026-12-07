import urllib.request
import urllib.parse
import json
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# (nombre_archivo, lista_de_terminos_busqueda_en_wikimedia)
busquedas = [
    # Membresías
    ("xgp.jpg", ["Xbox Game Pass", "Xbox logo"]),
    ("psp.jpg", ["PlayStation Plus", "PlayStation logo"]),

    # Consolas PlayStation (ps5.jpg ya funciona bien, bajamos ps4 y ps3)
    ("ps4.jpg", ["PlayStation 4 console", "Sony PlayStation 4"]),
    ("ps3.jpg", ["PlayStation 3 Slim", "PlayStation 3 console"]),

    # Consolas Xbox (xbox-series.jpg ya funciona bien para Series X, bajamos las demás)
    ("xss.jpg", ["Xbox Series S console", "Xbox Series S"]),
    ("xox.jpg", ["Xbox One X console", "Xbox One X"]),
    ("xos.jpg", ["Xbox One S console", "Xbox One S"]),
    ("xof.jpg", ["Xbox One console", "Original Xbox One"]),
    ("x360.jpg", ["Xbox 360 S console", "Xbox 360 console"]),

    # Procesadores (cada uno distinto)
    ("r5-5600x.jpg", ["AMD Ryzen 5", "AMD Ryzen processor"]),
    ("r7-7800x3d.jpg", ["AMD Ryzen 7", "Ryzen AM5 CPU"]),
    ("i5-14600kf.jpg", ["Intel Core i5", "Intel LGA 1700 CPU"]),
    ("i7-14700f.jpg", ["Intel Core i7", "Intel processor die"]),

    # Tarjetas Gráficas (cada una distinta)
    ("rtx-4060.jpg", ["Nvidia GeForce RTX", "GeForce RTX graphics card"]),
    ("rtx-4070s.jpg", ["Nvidia Founders Edition", "RTX 4070"]),
    ("rx-7600.jpg", ["AMD Radeon RX", "Radeon graphics card"]),
    ("rx-7800xt.jpg", ["AMD Radeon", "GPU heatsink fan"]),

    # Motherboards (cada una distinta)
    ("mb-b550.jpg", ["Socket AM4 motherboard", "ASUS motherboard"]),
    ("mb-b650.jpg", ["MSI motherboard", "ATX motherboard"]),
    ("mb-z790.jpg", ["LGA 1700 motherboard", "Gigabyte motherboard"]),

    # Almacenamiento (cada uno distinto)
    ("ssd-1tb.jpg", ["M.2 NVMe SSD", "NVMe solid state drive"]),
    ("ssd-2tb.jpg", ["Samsung SSD", "M.2 2280 SSD"]),
    ("hdd-2tb.jpg", ["3.5 inch hard disk drive", "SATA hard drive"]),

    # Monitores (cada uno distinto)
    ("mon-24.jpg", ["Gaming monitor", "LCD computer monitor"]),
    ("mon-27.jpg", ["IPS computer monitor", "Widescreen monitor"]),
    ("mon-34c.jpg", ["Curved monitor", "Ultrawide monitor"]),

    # Periféricos (cada uno distinto)
    ("tecl-red.jpg", ["Mechanical keyboard RGB", "Mechanical gaming keyboard"]),
    ("tecl-tkl.jpg", ["Tenkeyless keyboard", "Compact mechanical keyboard"]),
    ("mouse-pro.jpg", ["Gaming mouse", "Logitech wireless mouse"]),
    ("aud-71.jpg", ["Gaming headset", "Over-ear headphones microphone"]),

    # Carátulas de juegos (Xbox y PlayStation)
    ("caratula-halo.jpg", ["Halo Infinite", "Halo Infinite cover"]),
    ("caratula-forza.jpg", ["Forza Horizon 5", "Forza Horizon 5 cover"]),
    ("caratula-spider.jpg", ["Marvel's Spider-Man", "Spider-Man PS4 cover"]),
    ("caratula-gow.jpg", ["God of War Ragnarök", "God of War Ragnarok"])
]

def buscar_y_bajar(archivo, terminos):
    for termino in terminos:
        try:
            q = urllib.parse.quote(termino)
            api_url = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+{q}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json"
            req = urllib.request.Request(api_url, headers={"User-Agent": "PixelGamerApp/1.0 (Educational Project)"})
            with urllib.request.urlopen(req, timeout=12, context=ctx) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                pages = data.get("query", {}).get("pages", {})
                for pid in pages:
                    ii = pages[pid].get("imageinfo", [{}])[0]
                    img_url = ii.get("thumburl") or ii.get("url")
                    if not img_url:
                        continue
                    req_img = urllib.request.Request(img_url, headers={"User-Agent": "PixelGamerApp/1.0"})
                    with urllib.request.urlopen(req_img, timeout=15, context=ctx) as r_img:
                        img_bytes = r_img.read()
                        if len(img_bytes) > 5000:
                            with open(archivo, "wb") as f:
                                f.write(img_bytes)
                            print(f"[OK] {archivo} <- '{termino}' ({len(img_bytes)} bytes)")
                            return True
        except Exception as e:
            pass
    print(f"[FALLO] {archivo}")
    return False

for fname, terms in busquedas:
    buscar_y_bajar(fname, terms)
