import os

os.makedirs(".", exist_ok=True)

items = [
    # Membresías
    ("gamepass-ultimate.svg", "#107c10", "#084708", "#ffffff", "XBOX GAME PASS", "ULTIMATE • LOGO BLANCO", "PG-MEM-XGP"),
    ("ps-plus-deluxe.svg", "#003791", "#091526", "#fbbf24", "PLAYSTATION PLUS", "DELUXE / EXTRA • PS5 & PS4", "PG-MEM-PSP"),

    # Consolas PlayStation
    ("ps5-console.svg", "#1d4ed8", "#090d16", "#60a5fa", "PLAYSTATION 5", "ULTRA HD • SSD 825GB / 1TB", "PG-CON-PS5"),
    ("ps4-console.svg", "#1e3a8a", "#090d16", "#93c5fd", "PLAYSTATION 4", "SLIM / PRO • FULL HD 1080P", "PG-CON-PS4"),
    ("ps3-console.svg", "#312e81", "#090d16", "#a5b4fc", "PLAYSTATION 3", "CELL BROADBAND • HD GAMING", "PG-CON-PS3"),

    # Consolas Xbox
    ("xbox-series-x.svg", "#15803d", "#090d0b", "#4ade80", "XBOX SERIES X", "4K 120FPS • 1TB NVME SSD", "PG-CON-XSX"),
    ("xbox-series-s.svg", "#16a34a", "#090d0b", "#86efac", "XBOX SERIES S", "1440P DIGITAL • COMPACTA", "PG-CON-XSS"),
    ("xbox-one-x.svg", "#166534", "#090d0b", "#22c55e", "XBOX ONE X", "TRUE 4K • 6 TFLOPS", "PG-CON-XOX"),
    ("xbox-one-s.svg", "#15803d", "#090d0b", "#86efac", "XBOX ONE S", "4K HDR • ALL-DIGITAL / DISC", "PG-CON-XOS"),
    ("xbox-one-fat.svg", "#14532d", "#090d0b", "#4ade80", "XBOX ONE FAT", "EDICION ORIGINAL • 500GB/1TB", "PG-CON-XOF"),
    ("xbox-360.svg", "#16a34a", "#090d0b", "#bbf7d0", "XBOX 360", "CLASICA HD • ARCADE / SLIM", "PG-CON-360"),

    # Procesadores
    ("cpu-ryzen5-5600x.svg", "#dc2626", "#14090a", "#f87171", "RYZEN 5 5600X", "AMD AM4 • 6 NUCLEOS / 12 HILOS", "PG-CPU-R5"),
    ("cpu-ryzen7-7800x3d.svg", "#b91c1c", "#14090a", "#fca5a5", "RYZEN 7 7800X3D", "3D V-CACHE • GAMING EXTREMO", "PG-CPU-R7"),
    ("cpu-core-i5-14600kf.svg", "#2563eb", "#090d16", "#60a5fa", "CORE I5-14600KF", "INTEL LGA1700 • 14 NUCLEOS", "PG-CPU-I5"),
    ("cpu-core-i7-14700f.svg", "#1d4ed8", "#090d16", "#93c5fd", "CORE I7-14700F", "INTEL LGA1700 • 20 NUCLEOS", "PG-CPU-I7"),

    # Tarjetas Gráficas
    ("gpu-rtx-4060.svg", "#16a34a", "#0a120c", "#4ade80", "GEFORCE RTX 4060", "NVIDIA 8GB GDDR6 • DLSS 3", "PG-GPU-4060"),
    ("gpu-rtx-4070-super.svg", "#15803d", "#0a120c", "#86efac", "RTX 4070 SUPER", "NVIDIA 12GB GDDR6X • RAY TRACING", "PG-GPU-4070S"),
    ("gpu-rx-7600.svg", "#dc2626", "#14090a", "#f87171", "RADEON RX 7600", "AMD RDNA 3 • 8GB GDDR6", "PG-GPU-7600"),
    ("gpu-rx-7800-xt.svg", "#b91c1c", "#14090a", "#fca5a5", "RADEON RX 7800 XT", "AMD RDNA 3 • 16GB GDDR6", "PG-GPU-7800XT"),

    # Motherboards
    ("mobo-b550.svg", "#ef4444", "#121216", "#f87171", "MOTHERBOARD B550", "SOCKET AM4 • PCIE 4.0 / M.2", "PG-MB-B550"),
    ("mobo-b650.svg", "#dc2626", "#121216", "#fca5a5", "MOTHERBOARD B650", "SOCKET AM5 • DDR5 / WIFI 6", "PG-MB-B650"),
    ("mobo-z790.svg", "#3b82f6", "#0b111e", "#93c5fd", "MOTHERBOARD Z790", "SOCKET LGA1700 • DDR5 OVERCLOCK", "PG-MB-Z790"),

    # Almacenamiento
    ("ssd-nvme-1tb.svg", "#ef4444", "#121216", "#f87171", "SSD NVME 1TB M.2", "PCIE GEN4 • HASTA 5000 MB/S", "PG-SSD-1TB"),
    ("ssd-nvme-2tb.svg", "#dc2626", "#121216", "#fca5a5", "SSD NVME 2TB M.2", "PCIE GEN4 • ALTA CAPACIDAD", "PG-SSD-2TB"),
    ("hdd-2tb.svg", "#71717a", "#121216", "#e4e4e7", "DISCO DURO 2TB HDD", "SATA III • RESPALDO Y ARCHIVOS", "PG-HDD-2TB"),

    # Monitores
    ("mon-24-165hz.svg", "#ef4444", "#121216", "#f87171", "MONITOR 24\" 165HZ", "FULL HD IPS • 1MS RESPUESTA", "PG-MON-24"),
    ("mon-27-180hz.svg", "#dc2626", "#121216", "#fca5a5", "MONITOR 27\" 180HZ", "QHD / IPS RAPIDO • HDR", "PG-MON-27"),
    ("mon-34-curvo.svg", "#b91c1c", "#121216", "#fecaca", "MONITOR 34\" CURVO", "ULTRAWIDE GAMING • 144HZ", "PG-MON-34C"),

    # Periféricos
    ("per-teclado-red.svg", "#ef4444", "#121216", "#f87171", "TECLADO MECANICO RGB", "SWITCH RED • ANTI-GHOSTING", "PG-PER-TECL"),
    ("per-teclado-tkl.svg", "#dc2626", "#121216", "#fca5a5", "TECLADO TKL COMPACTO", "SIN TECLADO NUMERICO • PRO", "PG-PER-TKL"),
    ("per-mouse-pro.svg", "#ef4444", "#121216", "#f87171", "MOUSE GAMER 26K DPI", "INALAMBRICO 2.4GHZ • 63G", "PG-MOU-PRO"),
    ("per-audifonos-71.svg", "#dc2626", "#121216", "#fca5a5", "AUDIFONOS SURROUND 7.1", "MICROFONO • AUDIO ESPACIAL", "PG-AUD-71"),

    # Juegos en descuento Xbox y PlayStation
    ("juego-xbox-halo.svg", "#107c10", "#072607", "#86efac", "JUEGO XBOX EN OFERTA", "EDICION DIGITAL • DESCUENTO", "PG-JUE-XBOX1"),
    ("juego-xbox-forza.svg", "#15803d", "#072607", "#4ade80", "FORZA / ACCION XBOX", "SERIES X|S & ONE • OFERTA", "PG-JUE-XBOX2"),
    ("juego-ps-spider.svg", "#003791", "#071124", "#93c5fd", "JUEGO PS5/PS4 OFERTA", "EDICION DIGITAL • DESCUENTO", "PG-JUE-PS1"),
    ("juego-ps-gow.svg", "#1d4ed8", "#071124", "#60a5fa", "AVENTURA PLAYSTATION", "PS5 & PS4 • REBAJA ESPECIAL", "PG-JUE-PS2"),
]

for fname, c1, c2, accent, title, sub, sku in items:
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="65%" stop-color="{c2}"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="360" rx="18" fill="url(#bg)"/>
  <rect x="20" y="20" width="560" height="320" rx="14" fill="none" stroke="{accent}" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="40" y="42" width="160" height="28" rx="6" fill="#09090b" fill-opacity="0.75"/>
  <text x="52" y="61" fill="{accent}" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700">{sku}</text>
  <text x="40" y="235" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900">{title}</text>
  <text x="40" y="274" fill="{accent}" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700">{sub}</text>
  <text x="40" y="314" fill="#d4d4d8" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600">PIXEL GAMER &amp; TECH • CATALOGO OFICIAL</text>
</svg>'''
    with open(fname, "w", encoding="utf-8") as f:
        f.write(svg)

print(f"Generadas {len(items)} imagenes en web/img")
