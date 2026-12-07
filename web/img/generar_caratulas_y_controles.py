def escapar(texto):
    return (
        str(texto)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )

# Carátulas de juegos (estilo portada limpia sin fotos equivocadas)
caratulas = [
    (
        "caratula-halo.svg",
        "#0f291e",
        "#107c10",
        "#4ade80",
        "XBOX SERIES X|S • XBOX ONE • PC",
        "-46% OFERTA",
        "HALO INFINITE",
        "CAMPAÑA Y MULTIJUGADOR",
        "EDICION DIGITAL"
    ),
    (
        "caratula-forza.svg",
        "#1f1409",
        "#ea580c",
        "#fdba74",
        "XBOX SERIES X|S • XBOX ONE • PC",
        "-42% OFERTA",
        "FORZA HORIZON 5",
        "FESTIVAL AUTOMOTOR EN MEXICO",
        "EDICION DIGITAL"
    ),
    (
        "caratula-spider.svg",
        "#24090e",
        "#dc2626",
        "#fca5a5",
        "PLAYSTATION 5 • PLAYSTATION 4",
        "-45% OFERTA",
        "MARVEL'S SPIDER-MAN",
        "ACCION Y AVENTURA EN NUEVA YORK",
        "EDICION DIGITAL"
    ),
    (
        "caratula-gow.svg",
        "#0b1628",
        "#003791",
        "#93c5fd",
        "PLAYSTATION 5 • PLAYSTATION 4",
        "-42% OFERTA",
        "GOD OF WAR RAGNAROK",
        "REINOS NORDICOS • EDICION ESPECIAL",
        "EDICION DIGITAL"
    ),
]

for fname, c_oscuro, c_vivo, acento, plat, dto, titulo, sub, pie in caratulas:
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
  <defs>
    <linearGradient id="portada" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{c_oscuro}"/>
      <stop offset="55%" stop-color="{c_vivo}"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="360" rx="18" fill="url(#portada)"/>
  <rect x="430" y="28" width="142" height="220" rx="12" fill="#09090b" fill-opacity="0.45" stroke="{acento}" stroke-width="2"/>
  <text x="446" y="62" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">CARATULA</text>
  <text x="446" y="92" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="900">{escapar(dto)}</text>
  <rect x="28" y="28" width="265" height="28" rx="6" fill="#09090b" fill-opacity="0.72"/>
  <text x="40" y="47" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800">{escapar(plat)}</text>
  <text x="28" y="210" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900">{escapar(titulo)}</text>
  <text x="28" y="248" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700">{escapar(sub)}</text>
  <line x1="28" y1="274" x2="395" y2="274" stroke="{acento}" stroke-opacity="0.45" stroke-width="2"/>
  <text x="28" y="308" fill="#f4f4f5" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700">{escapar(pie)} • PIXEL GAMER &amp; TECH</text>
</svg>'''
    with open(fname, "w", encoding="utf-8") as f:
        f.write(svg)

# Controles de colaboración y ediciones especiales (cada versión con su identidad fiel)
controles = [
    (
        "ctrl-xbox-starfield.svg",
        "#1c1917",
        "#78350f",
        "#fbbf24",
        "CONTROL INALAMBRICO XBOX",
        "EDICION COLABORACION STARFIELD",
        "GATILLOS BRONCE • PANEL TRANSPARENTE"
    ),
    (
        "ctrl-xbox-camo.svg",
        "#142318",
        "#15803d",
        "#86efac",
        "CONTROL INALAMBRICO XBOX",
        "EDICION ESPECIAL CAMO / MINERAL",
        "XBOX SERIES X|S • XBOX ONE • PC"
    ),
    (
        "ctrl-ps5-spiderman.svg",
        "#18090c",
        "#b91c1c",
        "#f87171",
        "DUALSENSE PS5 EDICION LIMITADA",
        "COLABORACION MARVEL'S SPIDER-MAN",
        "ROJO Y NEGRO • DETALLES ARACNIDOS"
    ),
    (
        "ctrl-ps5-galactic.svg",
        "#140b24",
        "#4c1d95",
        "#c4b5fd",
        "DUALSENSE PS5 EDICION ESPECIAL",
        "LINEA GALACTIC / MIDNIGHT",
        "GATILLOS ADAPTATIVOS • AUDIO HAPTICO"
    ),
]

for fname, c1, c2, acento, ed_top, nombre_ctrl, detalle_ctrl in controles:
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
  <defs>
    <linearGradient id="ctrlbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="65%" stop-color="{c2}"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="360" rx="18" fill="url(#ctrlbg)"/>
  <rect x="20" y="20" width="560" height="320" rx="14" fill="none" stroke="{acento}" stroke-opacity="0.45" stroke-width="2"/>
  <rect x="38" y="38" width="250" height="28" rx="6" fill="#09090b" fill-opacity="0.72"/>
  <text x="50" y="57" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">{escapar(ed_top)}</text>
  <rect x="425" y="48" width="132" height="86" rx="16" fill="#09090b" fill-opacity="0.55" stroke="{acento}" stroke-width="2.5"/>
  <circle cx="464" cy="91" r="14" fill="none" stroke="{acento}" stroke-width="2.5"/>
  <circle cx="518" cy="91" r="14" fill="none" stroke="{acento}" stroke-width="2.5"/>
  <text x="38" y="220" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900">{escapar(nombre_ctrl)}</text>
  <text x="38" y="258" fill="{acento}" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700">{escapar(detalle_ctrl)}</text>
  <text x="38" y="302" fill="#e4e4e7" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600">PIXEL GAMER &amp; TECH • EDICION VERIFICADA</text>
</svg>'''
    with open(fname, "w", encoding="utf-8") as f:
        f.write(svg)

print("Listo: 4 caratulas de juegos y 4 controles de edicion/colaboracion generados.")
