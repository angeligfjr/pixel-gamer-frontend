import urllib.request
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

fotos = {
    # Consolas PlayStation y Xbox (fotos reales)
    "ps5.jpg": [
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80",
        "https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "ps4.jpg": [
        "https://images.unsplash.com/photo-1592840496694-26d035ef52b3?w=800&q=80",
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&q=80"
    ],
    "ps3.jpg": [
        "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&q=80",
        "https://images.unsplash.com/photo-1592840496694-26d035ef52b3?w=800&q=80"
    ],
    "xbox-series.jpg": [
        "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&q=80",
        "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "xbox-one.jpg": [
        "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800&q=80",
        "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&q=80"
    ],
    "xbox-360.jpg": [
        "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80",
        "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800&q=80"
    ],

    # Tarjetas Gráficas y Procesadores / Motherboards / Almacenamiento
    "gpu.jpg": [
        "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=80",
        "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "cpu.jpg": [
        "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&q=80",
        "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "motherboard.jpg": [
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
        "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "ssd.jpg": [
        "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80",
        "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&q=80"
    ],

    # Monitores y Periféricos
    "monitor.jpg": [
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
        "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "teclado.jpg": [
        "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80"
    ],
    "mouse.jpg": [
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=80",
        "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&q=80"
    ],
    "audifonos.jpg": [
        "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
        "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],

    # Gaming / Membresías / Juegos en descuento
    "gaming-setup.jpg": [
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80"
    ]
}

for archivo, urls in fotos.items():
    ok = False
    for url in urls:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=15, context=ctx) as resp:
                data = resp.read()
                if len(data) > 4000:
                    with open(archivo, "wb") as f:
                        f.write(data)
                    print(f"[OK] {archivo} ({len(data)} bytes)")
                    ok = True
                    break
        except Exception as e:
            print(f"[WARN] {archivo} fallo en {url}: {e}")
    if not ok:
        print(f"[ERROR] No se pudo descargar {archivo}")
