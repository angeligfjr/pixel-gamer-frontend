import os

os.makedirs(".", exist_ok=True)

# (archivo, color_principal, color_secundario, acento, tipo_visual, linea1, linea2, linea3)
catalogo_img = [
    # Membresías
    ("xgp.svg", "#107c10", "#064006", "#ffffff", "xbox", "XBOX GAME PASS", "ULTIMATE • 3 MESES", "LOGO BLANCO / VERDE"),
    ("psp.svg", "#003791", "#091526", "#fbbf24", "ps", "PLAYSTATION PLUS", "DELUXE / EXTRA", "PS5 & PS4"),

    # Consolas PlayStation (cada una diferente)
    ("ps4.svg", "#1e3a8a", "#090d16", "#93c5fd", "console_ps4", "PLAYSTATION 4", "SLIM / PRO • 1TB", "DUALSHOCK 4"),
    ("ps3.svg", "#312e81", "#090d16", "#a5b4fc", "console_ps3", "PLAYSTATION 3", "SUPER SLIM / SLIM", "EDICION CLASICA"),

    # Consolas Xbox (cada una diferente)
    ("xss.svg", "#16a34a", "#090d0b", "#86efac", "console_xss", "XBOX SERIES S", "1440P • DIGITAL", "BLANCA COMPACTA"),
    ("xox.svg", "#166534", "#090d0b", "#22c55e", "console_xox", "XBOX ONE X", "4K NATIVO • 1TB", "EDICION NEGRA"),
    ("xos.svg", "#15803d", "#090d0b", "#86efac", "console_xos", "XBOX ONE S", "4K HDR • 1TB", "BLANCA / DISCO"),
    ("xof.svg", "#14532d", "#090d0b", "#4ade80", "console_xof", "XBOX ONE FAT", "MODELO ORIGINAL", "500GB / 1TB"),
    ("x360.svg", "#16a34a", "#090d0b", "#bbf7d0", "console_360", "XBOX 360", "SLIM / E • HD", "CLASICA XBOX"),

    # Procesadores (cada modelo distinto)
    ("r5-5600x.svg", "#dc2626", "#14090a", "#f87171", "chip_amd", "RYZEN 5 5600X", "SOCKET AM4 • 3.7GHZ", "6 NUCLEOS / 12 HILOS"),
    ("r7-7800x3d.svg", "#991b1b", "#14090a", "#fca5a5", "chip_amd3d", "RYZEN 7 7800X3D", "SOCKET AM5 • 3D V-CACHE", "8 NUCLEOS / 16 HILOS"),
    ("i5-14600kf.svg", "#2563eb", "#090d16", "#60a5fa", "chip_intel", "CORE i5-14600KF", "LGA1700 • HASTA 5.3GHZ", "14 NUCLEOS / 20 HILOS"),
    ("i7-14700f.svg", "#1d4ed8", "#090d16", "#93c5fd", "chip_intel_pro", "CORE i7-14700F", "LGA1700 • HASTA 5.4GHZ", "20 NUCLEOS / 28 HILOS"),

    # Tarjetas Gráficas (cada modelo distinto)
    ("rtx-4060.svg", "#16a34a", "#0a120c", "#4ade80", "gpu_nv", "RTX 4060 8GB", "GDDR6 • DLSS 3", "VENTILADOR DUAL"),
    ("rtx-4070s.svg", "#15803d", "#0a120c", "#86efac", "gpu_nv_pro", "RTX 4070 SUPER", "12GB GDDR6X • RAY TRACING", "SERIE SUPER"),
    ("rx-7600.svg", "#dc2626", "#14090a", "#f87171", "gpu_amd", "RADEON RX 7600", "8GB GDDR6 • RDNA 3", "AMD FSR"),
    ("rx-7800xt.svg", "#b91c1c", "#14090a", "#fca5a5", "gpu_amd_pro", "RADEON RX 7800 XT", "16GB GDDR6 • RDNA 3", "ALTO FPS QHD"),

    # Motherboards (cada modelo distinto)
    ("mb-b550.svg", "#ef4444", "#121216", "#f87171", "mobo", "MOTHERBOARD B550M", "SOCKET AM4 • DDR4", "PCIE 4.0 / M.2"),
    ("mb-b650.svg", "#dc2626", "#121216", "#fca5a5", "mobo", "MOTHERBOARD B650", "SOCKET AM5 • DDR5", "WI-FI 6 / M.2"),
    ("mb-z790.svg", "#3b82f6", "#0b111e", "#93c5fd", "mobo", "MOTHERBOARD Z790", "LGA1700 • DDR5", "PCIE 5.0 / VRM PRO"),

    # Almacenamiento (cada modelo distinto)
    ("ssd-1tb.svg", "#ef4444", "#121216", "#f87171", "ssd", "SSD NVME 1TB", "M.2 PCIE GEN4", "HASTA 5000 MB/S"),
    ("ssd-2tb.svg", "#dc2626", "#121216", "#fca5a5", "ssd", "SSD NVME 2TB", "M.2 PCIE GEN4", "GRAN CAPACIDAD"),
    ("hdd-2tb.svg", "#52525b", "#121216", "#e4e4e7", "hdd", "DISCO DURO 2TB", "SATA III • 3.5\"", "RESPALDO Y DATOS"),

    # Monitores (cada modelo distinto)
    ("mon-24.svg", "#ef4444", "#121216", "#f87171", "mon_flat", "MONITOR 24\" FHD", "PANEL IPS • 165HZ", "1MS RESPUESTA"),
    ("mon-27.svg", "#dc2626", "#121216", "#fca5a5", "mon_flat", "MONITOR 27\" QHD", "PANEL IPS • 180HZ", "HDR / ADAPTIVE-SYNC"),
    ("mon-34c.svg", "#b91c1c", "#121216", "#fecaca", "mon_curve", "MONITOR 34\" CURVO", "ULTRAWIDE 21:9", "144HZ INMERSIVO"),

    # Periféricos (cada modelo distinto)
    ("tecl-red.svg", "#ef4444", "#121216", "#f87171", "kb", "TECLADO MECANICO", "SWITCH RED • RGB", "FULL SIZE"),
    ("tecl-tkl.svg", "#dc2626", "#121216", "#fca5a5", "kb_tkl", "TECLADO TKL RGB", "COMPACTO SIN NUMPAD", "EDICION PRO"),
    ("mouse-pro.svg", "#ef4444", "#121216", "#f87171", "mouse", "MOUSE INALAMBRICO", "26.000 DPI • 63G", "2.4GHZ BAJA LATENCIA"),
    ("aud-71.svg", "#dc2626", "#121216", "#fca5a5", "headset", "AUDIFONOS 7.1", "SURROUND VIRTUAL", "MICROFONO GAMER"),

    # Carátulas de juegos en descuento Xbox y PlayStation
    ("caratula-halo.svg", "#107c10", "#062906", "#86efac", "cover_xbox", "HALO INFINITE", "CARATULA XBOX • -46%", "EDICION DIGITAL"),
    ("caratula-forza.svg", "#15803d", "#062906", "#4ade80", "cover_xbox", "FORZA HORIZON 5", "CARATULA XBOX • -42%", "VELOCIDAD & MUNDO ABIERTO"),
    ("caratula-spider.svg", "#003791", "#071124", "#93c5fd", "cover_ps", "SPIDER-MAN", "CARATULA PS5/PS4 • -45%", "ACCION EN CIUDAD"),
    ("caratula-gow.svg", "#1d4ed8", "#071124", "#60a5fa", "cover_ps", "GOD OF WAR RAGNAROK", "CARATULA PS5/PS4 • -42%", "AVENTURA MITOLOGICA"),
]

for fname, c1, c2, acento, visual, l1, l2, l3 in catalogo_img:
    badge_plat = "XBOX" if "xbox" in visual else ("PLAYSTATION" if "ps" in visual or "cover_ps" in visual else "HARDWARE")
    extra = ""
    if visual == "xbox":
        extra = '<circle cx="485" cy="115" r="70" fill="none" stroke="#fff" stroke-width="7"/><path d="M445 70c20-12 60-12 80 0-20 18-44 46-60 82-12-26-20-52-20-82z" fill="#fff"/><path d="M525 70c0 30-8 56-20 82-16-36-40-64-60-82 20-12 60-12 80 0z" fill="#fff" fill-opacity="0.85"/>'
    elif visual == "ps":
        extra = '<rect x="420" y="55" width="135" height="90" rx="14" fill="#091526" fill-opacity="0.75" stroke="#fbbf24" stroke-width="3"/><text x="438" y="108" fill="#fff" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="900">PS</text><text x="490" y="106" fill="#fbbf24" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800">PLUS</text>'
    elif visual.startswith("cover_"):
        extra = f'<rect x="415" y="45" width="145" height="190" rx="10" fill="#09090b" fill-opacity="0.65" stroke="{acento}" stroke-width="3"/><text x="432" y="80" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800">CARATULA</text><text x="432" y="112" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="900">{badge_plat}</text>'
    elif visual.startswith("console_"):
        extra = f'<rect x="435" y="55" width="110" height="105" rx="12" fill="#09090b" fill-opacity="0.6" stroke="{acento}" stroke-width="3"/><circle cx="490" cy="108" r="24" fill="none" stroke="{acento}" stroke-width="3"/>'
    elif visual.startswith("chip_"):
        extra = f'<rect x="435" y="55" width="105" height="105" rx="10" fill="#09090b" fill-opacity="0.7" stroke="{acento}" stroke-width="3"/><rect x="458" y="78" width="59" height="59" rx="6" fill="none" stroke="{acento}" stroke-width="2"/>'
    elif visual.startswith("gpu_"):
        extra = f'<rect x="415" y="65" width="150" height="82" rx="10" fill="#09090b" fill-opacity="0.7" stroke="{acento}" stroke-width="3"/><circle cx="458" cy="106" r="22" fill="none" stroke="{acento}" stroke-width="3"/><circle cx="520" cy="106" r="22" fill="none" stroke="{acento}" stroke-width="3"/>'
    elif visual.startswith("mon_"):
        curva = "Q490 50 560 72 L560 132 Q490 112 420 132 L420 72 Z" if "curve" in visual else ""
        if curva:
            extra = f'<path d="{curva}" fill="#09090b" fill-opacity="0.65" stroke="{acento}" stroke-width="3"/><line x1="490" y1="122" x2="490" y2="155" stroke="{acento}" stroke-width="4"/>'
        else:
            extra = f'<rect x="420" y="58" width="140" height="86" rx="8" fill="#09090b" fill-opacity="0.65" stroke="{acento}" stroke-width="3"/><line x1="490" y1="144" x2="490" y2="164" stroke="{acento}" stroke-width="4"/><line x1="465" y1="164" x2="515" y2="164" stroke="{acento}" stroke-width="4"/>'

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="65%" stop-color="{c2}"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="360" rx="18" fill="url(#bg)"/>
  <rect x="18" y="18" width="564" height="324" rx="14" fill="none" stroke="{acento}" stroke-opacity="0.4" stroke-width="2"/>
  <rect x="38" y="38" width="160" height="28" rx="6" fill="#09090b" fill-opacity="0.75"/>
  <text x="50" y="57" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">{badge_plat}</text>
  {extra}
  <text x="38" y="226" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900">{l1}</text>
  <text x="38" y="264" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700">{l2}</text>
  <text x="38" y="302" fill="#e4e4e7" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600">{l3} • PIXEL GAMER &amp; TECH</text>
</svg>'''
    with open(fname, "w", encoding="utf-8") as f:
        f.write(svg)

print(f"Generadas {len(catalogo_img)} imagenes unicas en web/img")
