function tarjetaMembresia(tipo) {
    if (tipo === "xbox") {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
            <defs>
                <linearGradient id="xg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#107c10"/>
                    <stop offset="100%" stop-color="#063b06"/>
                </linearGradient>
            </defs>
            <rect width="600" height="360" rx="18" fill="url(#xg)"/>
            <circle cx="485" cy="120" r="76" fill="none" stroke="#ffffff" stroke-width="8"/>
            <path d="M442 72c22-14 64-14 86 0-22 18-48 50-66 90-14-28-22-58-20-90z" fill="#ffffff"/>
            <path d="M528 72c2 32-6 62-20 90-18-40-44-72-66-90 22-14 64-14 86 0z" fill="#ffffff" fill-opacity="0.88"/>
            <text x="38" y="232" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900">XBOX GAME PASS</text>
            <text x="38" y="272" fill="#dcfce7" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700">ULTIMATE - PC Y CONSOLA</text>
            <text x="38" y="314" fill="#bbf7d0" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600">PIXEL GAMER AND TECH</text>
        </svg>`;
        return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
        <defs>
            <linearGradient id="psg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#003791"/>
                <stop offset="65%" stop-color="#0b192c"/>
                <stop offset="100%" stop-color="#09090b"/>
            </linearGradient>
        </defs>
        <rect width="600" height="360" rx="18" fill="url(#psg)"/>
        <rect x="415" y="52" width="145" height="96" rx="16" fill="#091526" fill-opacity="0.7" stroke="#fbbf24" stroke-width="3"/>
        <text x="435" y="110" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900">PS</text>
        <text x="492" y="108" fill="#fbbf24" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800">PLUS</text>
        <text x="38" y="232" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900">PLAYSTATION PLUS</text>
        <text x="38" y="272" fill="#fde68a" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700">DELUXE / EXTRA - PS5 Y PS4</text>
        <text x="38" y="314" fill="#cbd5e1" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600">PIXEL GAMER AND TECH</text>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const productos = [
    // Membresías
    { sku: "PG-MEM-XGP", nombre: "Xbox Game Pass Ultimate (3 Meses)", categoria: "Membresías", precio: 135000, stock: 50, imagen: "img/mem-xbox-gp.jpg", respaldo: "img/xbox-series.jpg", etiqueta: "Logo Blanco / Verde", specs: ["Tarjeta digital Xbox Game Pass Ultimate", "Acceso en Xbox Series X|S, Xbox One y PC", "Incluye EA Play y multijugador online"] },
    { sku: "PG-MEM-PSP", nombre: "PlayStation Plus Deluxe / Extra (3 Meses)", categoria: "Membresías", precio: 145000, stock: 45, imagen: "img/mem-ps-plus.jpg", respaldo: "img/ps5.jpg", etiqueta: "PS Plus", specs: ["Suscripción PlayStation Plus para PS5 y PS4", "Catálogo de juegos descargables y pruebas", "Juego online y guardado en la nube"] },

    // Consolas PlayStation
    { sku: "PG-CON-PS5", nombre: "Consola PlayStation 5 (Edición Disco / Slim)", categoria: "Consolas", precio: 2550000, stock: 7, imagen: "img/ps5.jpg", respaldo: "img/ps4.jpg", etiqueta: "PS5", specs: ["SSD ultrarrápido de 1TB", "Soporte 4K hasta 120Hz y Ray Tracing", "Control inalámbrico DualSense"] },
    { sku: "PG-CON-PS4", nombre: "Consola PlayStation 4 Slim / Pro 1TB", categoria: "Consolas", precio: 1180000, stock: 10, imagen: "img/ps4.jpg", respaldo: "img/ps5.jpg", etiqueta: "PS4", specs: ["Almacenamiento de 1TB", "Resolución Full HD 1080p / 4K escalado en Pro", "Incluye control DualShock 4"] },
    { sku: "PG-CON-PS3", nombre: "Consola PlayStation 3 Super Slim / Slim", categoria: "Consolas", precio: 520000, stock: 8, imagen: "img/ps3.jpg", respaldo: "img/ps4.jpg", etiqueta: "PS3", specs: ["Procesador Cell Broadband Engine", "Salida HDMI HD hasta 1080p", "Catálogo clásico PlayStation 3"] },

    // Consolas Xbox
    { sku: "PG-CON-XSX", nombre: "Consola Xbox Series X 1TB 4K", categoria: "Consolas", precio: 2480000, stock: 6, imagen: "img/xbox-series.jpg", respaldo: "img/xss.jpg", etiqueta: "Series X", specs: ["12 teraflops de potencia gráfica", "SSD NVMe de 1TB y lector 4K UHD", "Compatible con Game Pass"] },
    { sku: "PG-CON-XSS", nombre: "Consola Xbox Series S 512GB / 1TB Digital", categoria: "Consolas", precio: 1420000, stock: 11, imagen: "img/xss.jpg", respaldo: "img/xbox-series.jpg", etiqueta: "Series S", specs: ["Diseño compacto 100% digital", "Hasta 120 FPS y Ray Tracing", "Ideal para Game Pass"] },
    { sku: "PG-CON-XOX", nombre: "Consola Xbox One X 1TB 4K", categoria: "Consolas", precio: 1150000, stock: 5, imagen: "img/xox.jpg", respaldo: "img/xbox-series.jpg", etiqueta: "One X", specs: ["6 teraflops con 12GB GDDR5", "Soporte 4K nativo y HDR10", "Retrocompatible con Xbox One y 360"] },
    { sku: "PG-CON-XOS", nombre: "Consola Xbox One S 1TB", categoria: "Consolas", precio: 890000, stock: 9, imagen: "img/xos.jpg", respaldo: "img/xss.jpg", etiqueta: "One S", specs: ["Reproducción multimedia 4K HDR", "Almacenamiento de 1TB", "Incluye control inalámbrico"] },
    { sku: "PG-CON-XOF", nombre: "Consola Xbox One Fat Original 500GB/1TB", categoria: "Consolas", precio: 740000, stock: 7, imagen: "img/xof.jpg", respaldo: "img/xox.jpg", etiqueta: "One Fat", specs: ["Modelo original Xbox One", "Salida HDMI y puertos USB", "Amplia biblioteca de juegos"] },
    { sku: "PG-CON-360", nombre: "Consola Xbox 360 Slim / E", categoria: "Consolas", precio: 460000, stock: 12, imagen: "img/x360.jpg", respaldo: "img/xos.jpg", etiqueta: "Xbox 360", specs: ["Salida HDMI 1080p", "Catálogo clásico de Xbox 360", "Incluye control y fuente"] },

    // Procesadores
    { sku: "PG-CPU-R5", nombre: "AMD Ryzen 5 5600X (AM4, 6 Núcleos)", categoria: "Procesadores", precio: 580000, stock: 16, imagen: "img/r5-5600x.jpg", respaldo: "img/r7-7800x3d.jpg", etiqueta: "AMD AM4", specs: ["6 núcleos / 12 hilos hasta 4.6 GHz", "35MB caché total", "Socket AM4"] },
    { sku: "PG-CPU-R7", nombre: "AMD Ryzen 7 7800X3D (AM5, 3D V-Cache)", categoria: "Procesadores", precio: 1790000, stock: 8, imagen: "img/r7-7800x3d.jpg", respaldo: "img/r5-5600x.jpg", etiqueta: "Top Gaming", specs: ["8 núcleos / 16 hilos con 3D V-Cache", "Plataforma AM5 DDR5", "Alto rendimiento en juegos"] },
    { sku: "PG-CPU-I5", nombre: "Intel Core i5-14600KF (LGA1700, 14 Núcleos)", categoria: "Procesadores", precio: 1190000, stock: 12, imagen: "img/i5-14600kf.jpg", respaldo: "img/i7-14700f.jpg", etiqueta: "Intel 14a Gen", specs: ["14 núcleos / 20 hilos hasta 5.3 GHz", "Socket LGA1700", "Multiplicador desbloqueado"] },
    { sku: "PG-CPU-I7", nombre: "Intel Core i7-14700F (LGA1700, 20 Núcleos)", categoria: "Procesadores", precio: 1580000, stock: 7, imagen: "img/i7-14700f.jpg", respaldo: "img/i5-14600kf.jpg", etiqueta: "Alto Rendimiento", specs: ["20 núcleos / 28 hilos hasta 5.4 GHz", "Socket LGA1700", "Ideal para gaming y trabajo"] },

    // Tarjetas Gráficas
    { sku: "PG-GPU-4060", nombre: "NVIDIA GeForce RTX 4060 8GB GDDR6", categoria: "Tarjetas Gráficas", precio: 1450000, stock: 12, imagen: "img/rtx-4060.jpg", respaldo: "img/rtx-4070s.jpg", etiqueta: "RTX 4060", specs: ["8GB GDDR6 128-bit", "DLSS 3 y Frame Generation", "Fuente recomendada 550W"] },
    { sku: "PG-GPU-4070S", nombre: "NVIDIA GeForce RTX 4070 SUPER 12GB", categoria: "Tarjetas Gráficas", precio: 2790000, stock: 6, imagen: "img/rtx-4070s.jpg", respaldo: "img/rtx-4060.jpg", etiqueta: "RTX 4070 SUPER", specs: ["12GB GDDR6X 192-bit", "Ray Tracing y DLSS 3", "Ideal para 1440p"] },
    { sku: "PG-GPU-7600", nombre: "AMD Radeon RX 7600 8GB GDDR6", categoria: "Tarjetas Gráficas", precio: 1290000, stock: 10, imagen: "img/rx-7600.jpg", respaldo: "img/rx-7800xt.jpg", etiqueta: "RX 7600", specs: ["8GB GDDR6 arquitectura RDNA 3", "Soporte AMD FSR", "HDMI 2.1 y DisplayPort 2.1"] },
    { sku: "PG-GPU-7800XT", nombre: "AMD Radeon RX 7800 XT 16GB GDDR6", categoria: "Tarjetas Gráficas", precio: 2290000, stock: 5, imagen: "img/rx-7800xt.jpg", respaldo: "img/rx-7600.jpg", etiqueta: "RX 7800 XT", specs: ["16GB GDDR6 bus 256-bit", "Gran capacidad de VRAM", "Gaming QHD de alto FPS"] },

    // Motherboards
    { sku: "PG-MB-B550", nombre: "Motherboard B550M Pro AM4 DDR4", categoria: "Motherboards", precio: 490000, stock: 14, imagen: "img/mb-b550.jpg", respaldo: "img/mb-b650.jpg", etiqueta: "B550 AM4", specs: ["Compatible con Ryzen 5000", "PCIe 4.0 x16 y M.2 NVMe", "4 slots DDR4"] },
    { sku: "PG-MB-B650", nombre: "Motherboard B650 WiFi AM5 DDR5", categoria: "Motherboards", precio: 840000, stock: 9, imagen: "img/mb-b650.jpg", respaldo: "img/mb-z790.jpg", etiqueta: "B650 AM5", specs: ["Compatible con Ryzen 7000/8000/9000", "Memoria DDR5 y Wi-Fi 6", "Ranuras M.2 de alta velocidad"] },
    { sku: "PG-MB-Z790", nombre: "Motherboard Z790 LGA1700 DDR5", categoria: "Motherboards", precio: 1090000, stock: 6, imagen: "img/mb-z790.jpg", respaldo: "img/mb-b650.jpg", etiqueta: "Z790 Intel", specs: ["Compatible con Intel 12a/13a/14a Gen", "VRM reforzado y DDR5", "PCIe 5.0"] },

    // Almacenamiento
    { sku: "PG-SSD-1TB", nombre: "SSD NVMe M.2 1TB PCIe 4.0", categoria: "Almacenamiento", precio: 340000, stock: 18, imagen: "img/ssd-1tb.jpg", respaldo: "img/ssd-2tb.jpg", etiqueta: "1TB NVMe", specs: ["1TB formato M.2 2280", "Lectura hasta 5.000 MB/s", "PCIe 4.0 x4"] },
    { sku: "PG-SSD-2TB", nombre: "SSD NVMe M.2 2TB PCIe 4.0", categoria: "Almacenamiento", precio: 610000, stock: 11, imagen: "img/ssd-2tb.jpg", respaldo: "img/ssd-1tb.jpg", etiqueta: "2TB NVMe", specs: ["2TB para juegos pesados", "Interfaz PCIe Gen4 x4", "Alta velocidad de carga"] },
    { sku: "PG-HDD-2TB", nombre: "Disco Duro Mecánico 2TB SATA III", categoria: "Almacenamiento", precio: 255000, stock: 15, imagen: "img/hdd-2tb.jpg", respaldo: "img/ssd-1tb.jpg", etiqueta: "2TB HDD", specs: ["2TB de almacenamiento", "Interfaz SATA 6Gb/s", "Ideal para respaldos"] },

    // Monitores
    { sku: "PG-MON-24", nombre: "Monitor Gamer 24'' FHD IPS 165Hz 1ms", categoria: "Monitores", precio: 780000, stock: 9, imagen: "img/mon-24.jpg", respaldo: "img/mon-27.jpg", etiqueta: "24\" 165Hz", specs: ["24 pulgadas Full HD IPS", "165Hz y 1ms", "HDMI y DisplayPort"] },
    { sku: "PG-MON-27", nombre: "Monitor Gamer 27'' QHD IPS 180Hz", categoria: "Monitores", precio: 1190000, stock: 7, imagen: "img/mon-27.jpg", respaldo: "img/mon-34c.jpg", etiqueta: "27\" 180Hz", specs: ["27 pulgadas gran nitidez", "180Hz de refresco fluido", "Soporte Adaptive-Sync"] },
    { sku: "PG-MON-34C", nombre: "Monitor Ultrawide Curvo 34'' 144Hz", categoria: "Monitores", precio: 1690000, stock: 4, imagen: "img/mon-34c.jpg", respaldo: "img/mon-27.jpg", etiqueta: "34\" Curvo", specs: ["Formato panorámico 21:9", "Curvatura inmersiva y 144Hz", "Ideal para gaming y multitarea"] },

    // Periféricos
    { sku: "PG-PER-TECL", nombre: "Teclado Mecánico RGB Switch Red", categoria: "Periféricos", precio: 210000, stock: 20, imagen: "img/tecl-red.jpg", respaldo: "img/tecl-tkl.jpg", etiqueta: "Switch Red", specs: ["Switches mecánicos lineales", "Iluminación RGB y USB-C", "Anti-ghosting completo"] },
    { sku: "PG-PER-TKL", nombre: "Teclado Mecánico Compacto TKL RGB", categoria: "Periféricos", precio: 195000, stock: 14, imagen: "img/tecl-tkl.jpg", respaldo: "img/tecl-red.jpg", etiqueta: "TKL RGB", specs: ["Diseño compacto sin pad numérico", "Más espacio para el mouse", "Retroiluminación RGB"] },
    { sku: "PG-MOU-PRO", nombre: "Mouse Gamer Inalámbrico 26000 DPI", categoria: "Periféricos", precio: 185000, stock: 18, imagen: "img/mouse-pro.jpg", respaldo: "img/tecl-red.jpg", etiqueta: "26.000 DPI", specs: ["Sensor óptico hasta 26.000 DPI", "Conexión 2.4GHz y USB-C", "Peso ligero de 63g"] },
    { sku: "PG-AUD-71", nombre: "Audífonos Gamer Surround 7.1", categoria: "Periféricos", precio: 240000, stock: 14, imagen: "img/aud-71.jpg", respaldo: "img/mouse-pro.jpg", etiqueta: "Audio 7.1", specs: ["Sonido envolvente virtual 7.1", "Micrófono con cancelación de ruido", "Compatible con PC y consolas"] },

    // Sillas Gamer
    { sku: "PG-SIL-ERG1", nombre: "Silla Gamer Ergonómica Negro / Rojo", categoria: "Sillas Gamer", precio: 890000, stock: 7, imagen: "img/silla-ergo-negra.jpg", etiqueta: "Ergonómica", specs: ["Reclinación ajustable y reposabrazos 2D/4D", "Cojines lumbar y cervical incluidos", "Base resistente con ruedas silenciosas"] },
    { sku: "PG-SIL-TBL1", nombre: "Silla Gamer Tela Transpirable Blanca / Gris", categoria: "Sillas Gamer", precio: 960000, stock: 6, imagen: "img/silla-tela-blanca.jpg", etiqueta: "Tela Pro", specs: ["Tela fresca y transpirable para largas sesiones", "Soporte lumbar adaptable y altura regulable", "Estilo limpio para setup blanco o gris"] },

    // Consolas Portatiles
    { sku: "PG-PRT-SWO1", nombre: "Consola Portátil Nintendo Switch OLED", categoria: "Consolas Portátiles", precio: 1480000, stock: 8, imagen: "img/portatil-switch-oled.jpg", etiqueta: "OLED 7\"", specs: ["Pantalla OLED vibrante de 7 pulgadas", "Dock con puerto LAN por cable y modo TV", "Almacenamiento interno de 64GB ampliable"] },
    { sku: "PG-PRT-ROG1", nombre: "Consola Portátil Gaming PC (ROG Ally / Steam Deck)", categoria: "Consolas Portátiles", precio: 2650000, stock: 5, imagen: "img/portatil-rog-ally.jpg", etiqueta: "Handheld", specs: ["Pantalla de alta tasa de refresco", "Juega tu biblioteca portátil en cualquier lugar", "Controles integrados con gatillos y vibración"] },

    // Setup y Streaming
    { sku: "PG-STP-MIC1", nombre: "Micrófono Gamer USB para Streaming", categoria: "Setup y Streaming", precio: 290000, stock: 12, imagen: "img/setup-mic-usb.jpg", etiqueta: "Streaming", specs: ["Conexión USB plug-and-play para PC y consola", "Captura de voz clara para Discord, stream y chat", "Control de ganancia y monitoreo directo"] },
    { sku: "PG-STP-CAM1", nombre: "Cámara Web Full HD 60FPS para Setup / Stream", categoria: "Setup y Streaming", precio: 320000, stock: 9, imagen: "img/setup-cam-1080p.jpg", etiqueta: "1080p 60FPS", specs: ["Video fluido ideal para transmisiones y videollamadas", "Autoenfoque y corrección automática de luz", "Montaje estable sobre monitor o trípode"] },
    { sku: "PG-STP-CBX1", nombre: "Base de Carga Dual para Controles Xbox", categoria: "Setup y Streaming", precio: 145000, stock: 15, imagen: "img/setup-base-cargax.jpg", etiqueta: "Carga Xbox", specs: ["Carga simultánea para mandos inalámbricos Xbox", "Indicador LED de estado de carga", "Baterías recargables listas para jugar"] },
    { sku: "PG-STP-CBP1", nombre: "Base de Carga Dual para Controles PlayStation", categoria: "Setup y Streaming", precio: 155000, stock: 14, imagen: "img/setup-base-cargap.jpg", etiqueta: "Carga PS5", specs: ["Carga rápida y segura para controles DualSense", "Diseño compacto de escritorio para setup PlayStation", "Protección contra sobrecarga y cortocircuito"] },

    // Componentes PC faltantes
    { sku: "PG-RAM-DDR4", nombre: "Memoria RAM DDR4 32GB (2x16GB) RGB", categoria: "Componentes PC", precio: 360000, stock: 13, imagen: "img/ram-ddr4-32gb.jpg", etiqueta: "32GB DDR4", specs: ["Kit dual channel 2x16GB para plataformas DDR4", "Iluminación RGB sincronizable", "Ideal para gaming y multitarea"] },
    { sku: "PG-RAM-DDR5", nombre: "Memoria RAM DDR5 32GB (2x16GB) 6000MHz", categoria: "Componentes PC", precio: 540000, stock: 10, imagen: "img/ram-ddr5-32gb.jpg", etiqueta: "6000MHz DDR5", specs: ["Alto ancho de banda para plataformas DDR5", "Kit dual channel 2x16GB de baja latencia", "Estabilidad para gaming competitivo y creación"] },
    { sku: "PG-PSU-750G", nombre: "Fuente de Poder 750W 80+ Gold Modular", categoria: "Componentes PC", precio: 450000, stock: 9, imagen: "img/fuente-750w-gold.jpg", etiqueta: "750W Gold", specs: ["Certificación 80 Plus Gold de alta eficiencia", "Cables modulares para mejor flujo de aire", "Protecciones eléctricas completas para tu PC"] },
    { sku: "PG-GAB-ATX1", nombre: "Gabinete / Chasis Gamer ATX Vidrio Templado", categoria: "Componentes PC", precio: 310000, stock: 8, imagen: "img/gabinete-atx-rgb.jpg", etiqueta: "ATX RGB", specs: ["Panel lateral de vidrio templado", "Soporte para placas ATX / Micro-ATX y GPUs largas", "Excelente ventilación frontal para componentes gamer"] },

    // Juegos seleccionados y recientes
    { sku: "PG-JUE-PS7", nombre: "Uncharted: Colección Legado de los Ladrones", categoria: "Juegos en Oferta", precio: 145000, stock: 15, imagen: "img/uncharted.jpg", etiqueta: "PS5 Collection", specs: ["Incluye Uncharted 4 y El Legado Perdido remasterizados", "Modos de rendimiento y fidelidad visual", "Tiempos de carga casi instantáneos"] },
    { sku: "PG-JUE-PS8", nombre: "Marvel's Spider-Man 2", categoria: "Juegos en Oferta", precio: 229000, stock: 11, imagen: "img/spider2.jpg", etiqueta: "Edición Destacada", specs: ["Juega con Peter Parker y Miles Morales", "Nuevos trajes, habilidades y viaje rápido instantáneo", "Funciones completas del control DualSense"] },
    { sku: "PG-JUE-XB3", nombre: "Gears 5", categoria: "Juegos en Oferta", precio: 115000, stock: 18, imagen: "img/gears5.jpg", etiqueta: "Xbox Acción", specs: ["Campaña intensa, Horda y Versus multijugador", "Optimizado para Xbox Series X|S y PC", "Cooperativo local y en línea"] },
    { sku: "PG-JUE-XB4", nombre: "Gears of War: E-Day", categoria: "Juegos en Oferta", precio: 249000, stock: 10, imagen: "img/gears-eday.jpg", etiqueta: "Edición Especial", specs: ["Regreso a los orígenes del Día de la Emergencia", "Acción en tercera persona de nueva generación", "Ideal para fans de la franquicia Gears"] },
    { sku: "PG-JUE-GTA6", nombre: "Grand Theft Auto VI", categoria: "Juegos en Oferta", precio: 289000, stock: 20, imagen: "img/gta6.jpg", etiqueta: "Muy Esperado", specs: ["Mundo abierto en el estado de Leonida", "Nueva generación de detalle y narrativa", "Reserva y edición destacada del catálogo"] },
    { sku: "PG-JUE-XB5", nombre: "Senua's Saga: Hellblade II", categoria: "Juegos en Oferta", precio: 179000, stock: 9, imagen: "img/hellblade2.jpg", etiqueta: "Aventura Oscura", specs: ["Ambientación cinematográfica y sonido envolvente", "Historia intensa y combate visceral", "Optimizado para Xbox Series X|S"] },
    { sku: "PG-JUE-RE9", nombre: "Resident Evil 9", categoria: "Juegos en Oferta", precio: 259000, stock: 12, imagen: "img/re9.jpg", etiqueta: "Survival Horror", specs: ["Nueva entrega de terror y supervivencia", "Atmósfera tensa y gráficos de nueva generación", "Imprescindible para fans del survival horror"] },
    { sku: "PG-JUE-XB6", nombre: "Starfield", categoria: "Juegos en Oferta", precio: 189000, stock: 13, imagen: "img/caratula-halo.jpg", etiqueta: "RPG Espacial", specs: ["Explora sistemas estelares, planetas y naves", "Creación de personajes y misiones de facción", "Gran libertad de exploración y aventura"] },
    { sku: "PG-JUE-ER1", nombre: "Elden Ring: Shadow of the Erdtree Edition", categoria: "Juegos en Oferta", precio: 219000, stock: 10, imagen: "img/elden-ring.jpg", etiqueta: "GOTY Edition", specs: ["Juego base más expansión Shadow of the Erdtree", "Mundo abierto desafiante con jefes memorables", "Amplia variedad de armas, hechizos y builds"] },
    { sku: "PG-JUE-WUK1", nombre: "Black Myth: Wukong", categoria: "Juegos en Oferta", precio: 225000, stock: 11, imagen: "img/wukong.jpg", etiqueta: "Acción RPG", specs: ["Inspirado en Viaje al Oeste con combate ágil", "Jefes épicos y transformaciones especiales", "Gran apartado visual en consolas y PC"] },
    { sku: "PG-JUE-HL1", nombre: "Hogwarts Legacy", categoria: "Juegos en Oferta", precio: 169000, stock: 14, imagen: "img/hogwarts.jpg", etiqueta: "Mundo Mágico", specs: ["Explora Hogwarts y sus alrededores en mundo abierto", "Aprende hechizos, pociones y monta escobas", "Historia original en el universo mágico"] },
    { sku: "PG-JUE-FC25", nombre: "EA Sports FC 25", categoria: "Juegos en Oferta", precio: 199000, stock: 17, imagen: "img/fc25.jpg", etiqueta: "Deportes", specs: ["Modos Carrera, Ultimate Team y clubes", "Plantillas y competiciones de fútbol", "Ideal para partidas locales y en línea"] },

    // Controles Xbox y PlayStation (ediciones y colaboraciones)
    { sku: "PG-CTL-XCOL1", nombre: "Control Xbox Inalámbrico Edición Colaboración Starfield / Space", categoria: "Controles", precio: 360000, stock: 12, imagen: "img/ctrl-xbox-starfield.jpg", etiqueta: "Colab Starfield", specs: ["Conexión inalámbrica Xbox y Bluetooth para PC/móvil", "Diseño temático de colaboración especial", "Gatillos texturizados y botón compartir"] },
    { sku: "PG-CTL-XCOL2", nombre: "Control Xbox Inalámbrico Edición Colaboración Camo / Retro", categoria: "Controles", precio: 340000, stock: 10, imagen: "img/ctrl-xbox-camo.jpg", etiqueta: "Edición Camo", specs: ["Compatible con Xbox Series X|S, Xbox One y Windows", "Agarre antideslizante y puerto USB-C", "Batería AA o paquete recargable"] },
    { sku: "PG-CTL-PSCOL1", nombre: "Control PS5 DualSense Edición Colaboración Spider-Man / Limitada", categoria: "Controles", precio: 390000, stock: 9, imagen: "img/ctrl-ps5-spiderman.jpg", etiqueta: "Colab Spider-Man", specs: ["Retroalimentación háptica y gatillos adaptativos", "Micrófono integrado y altavoz en el control", "Diseño especial de edición limitada"] },
    { sku: "PG-CTL-PSCOL2", nombre: "Control PS5 DualSense Galactic / Midnight Especial", categoria: "Controles", precio: 350000, stock: 14, imagen: "img/ctrl-ps5-galactic.jpg", etiqueta: "Edición Galactic", specs: ["Compatible con PS5 y PC vía USB-C o Bluetooth", "Sensor de movimiento de 6 ejes", "Panel táctil capacitivo"] },

    // Carátulas de juegos en descuento Xbox y PlayStation
    { sku: "PG-JUE-XBOX1", nombre: "Halo Infinite (Edición Digital Xbox)", categoria: "Juegos en Oferta", precioAnterior: 220000, precio: 119000, stock: 30, imagen: "img/caratula-halo.jpg", etiqueta: "-46% DTO XBOX", specs: ["Xbox Series X|S, Xbox One y PC", "Campaña y multijugador en oferta", "Código digital verificable"] },
    { sku: "PG-JUE-XBOX2", nombre: "Forza Horizon 5 (Edición Digital Xbox)", categoria: "Juegos en Oferta", precioAnterior: 240000, precio: 139000, stock: 25, imagen: "img/caratula-forza.jpg", etiqueta: "-42% DTO XBOX", specs: ["Xbox Series X|S, Xbox One y PC", "Juego de carreras con descuento", "Entrega digital"] },
    { sku: "PG-JUE-PS1", nombre: "Marvel's Spider-Man (Edición Digital PS5/PS4)", categoria: "Juegos en Oferta", precioAnterior: 210000, precio: 115000, stock: 28, imagen: "img/caratula-spider.jpg", etiqueta: "-45% DTO PLAY", specs: ["PlayStation 5 y PlayStation 4", "Acción y aventura en oferta", "Código digital para PSN"] },
    { sku: "PG-JUE-PS2", nombre: "God of War Ragnarök (Edición Digital PS5/PS4)", categoria: "Juegos en Oferta", precioAnterior: 250000, precio: 145000, stock: 22, imagen: "img/caratula-gow.jpg", etiqueta: "-42% DTO PLAY", specs: ["PlayStation 5 y PlayStation 4", "Aventura en oferta especial", "Activación en PlayStation Store"] }
];

let carrito = [];

function formatoCOP(valor) {
    return "$" + valor.toLocaleString("es-CO") + " COP";
}

function renderCatalogo() {
    const texto = document.getElementById("buscador").value.toLowerCase();
    const cat = document.getElementById("filtro-categoria").value;
    const orden = document.getElementById("ordenar-por").value;
    const contenedor = document.getElementById("catalogo");
    contenedor.innerHTML = "";

    let filtrados = productos.filter(p =>
        (cat === "Todas" || p.categoria === cat) &&
        (p.nombre.toLowerCase().includes(texto) || p.sku.toLowerCase().includes(texto) || p.categoria.toLowerCase().includes(texto))
    );

    if (orden === "precio-asc") filtrados.sort((a, b) => a.precio - b.precio);
    if (orden === "precio-desc") filtrados.sort((a, b) => b.precio - a.precio);
    if (orden === "stock-desc") filtrados.sort((a, b) => b.stock - a.stock);

    filtrados.forEach(p => {
        const card = document.createElement("article");
        card.className = "card";
        const precioAntHtml = p.precioAnterior ? `<p class="precio-anterior">${formatoCOP(p.precioAnterior)}</p>` : "";
        const fallbackAttr = p.respaldo ? `onerror="this.onerror=null;this.src='${p.respaldo}';"` : "";
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${p.imagen}" alt="${p.nombre}" ${fallbackAttr}>
                <span class="badge-prod">${p.etiqueta}</span>
            </div>
            <div class="card-body">
                <div>
                    <span class="cat">${p.categoria}</span>
                    <h3>${p.nombre}</h3>
                    <p class="sku">SKU: ${p.sku}</p>
                </div>
                <div>
                    ${precioAntHtml}
                    <p class="precio">${formatoCOP(p.precio)}</p>
                    <p class="stock">Stock: ${p.stock} unidades</p>
                    <div class="card-btns">
                        <button class="btn-det" onclick="verDetalle('${p.sku}')">Detalles</button>
                        <button class="btn-add" onclick="agregarCarrito('${p.sku}')">Agregar</button>
                    </div>
                </div>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

function verDetalle(sku) {
    const prod = productos.find(p => p.sku === sku);
    if (!prod) return;
    const contenido = document.getElementById("modal-contenido");
    const itemsSpecs = prod.specs.map(s => `<li>${s}</li>`).join("");
    const fallbackAttr = prod.respaldo ? `onerror="this.onerror=null;this.src='${prod.respaldo}';"` : "";
    contenido.innerHTML = `
        <img class="modal-img" src="${prod.imagen}" alt="${prod.nombre}" ${fallbackAttr}>
        <span class="cat">${prod.categoria} | SKU: ${prod.sku}</span>
        <h2 style="margin: 0.4rem 0; color: #fff;">${prod.nombre}</h2>
        <p style="font-size: 1.25rem; font-weight: bold; color: #f87171;">${formatoCOP(prod.precio)}</p>
        <ul class="specs-list">${itemsSpecs}</ul>
        <button class="btn-primario" style="width: 100%;" onclick="agregarCarrito('${prod.sku}'); cerrarModal();">Agregar al carrito</button>
    `;
    document.getElementById("modal-detalle").classList.remove("oculto");
}

function cerrarModal() {
    document.getElementById("modal-detalle").classList.add("oculto");
}

function agregarCarrito(sku) {
    const prod = productos.find(p => p.sku === sku);
    if (!prod) return;
    const existente = carrito.find(item => item.sku === sku);
    if (existente) {
        if (existente.cantidad < prod.stock) existente.cantidad++;
    } else {
        carrito.push({ ...prod, cantidad: 1 });
    }
    renderCarrito();
    document.getElementById("panel-carrito").classList.remove("oculto");
}

function cambiarCantidad(sku, delta) {
    const idx = carrito.findIndex(item => item.sku === sku);
    if (idx === -1) return;
    carrito[idx].cantidad += delta;
    if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
    renderCarrito();
}

function renderCarrito() {
    const lista = document.getElementById("lista-pedido");
    lista.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    if (carrito.length === 0) {
        lista.innerHTML = `<li style="color:#a1a1aa; font-size:0.9rem;">Tu carrito está vacío.</li>`;
    } else {
        carrito.forEach(item => {
            total += item.precio * item.cantidad;
            totalItems += item.cantidad;
            const li = document.createElement("li");
            li.className = "item-carrito";
            li.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong><br>
                    <span style="color:#f87171;">${formatoCOP(item.precio * item.cantidad)}</span>
                </div>
                <div class="qty-btns">
                    <button onclick="cambiarCantidad('${item.sku}', -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad('${item.sku}', 1)">+</button>
                </div>
            `;
            lista.appendChild(li);
        });
    }

    document.getElementById("total-pedido").textContent = formatoCOP(total);
    document.getElementById("contador-carrito").textContent = totalItems;
}

document.getElementById("buscador").addEventListener("input", renderCatalogo);
document.getElementById("filtro-categoria").addEventListener("change", renderCatalogo);
document.getElementById("ordenar-por").addEventListener("change", renderCatalogo);
document.getElementById("btn-solo-ofertas").addEventListener("click", () => {
    document.getElementById("filtro-categoria").value = "Juegos en Oferta";
    renderCatalogo();
    document.getElementById("catalogo-seccion").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("cerrar-modal").addEventListener("click", cerrarModal);
document.getElementById("btn-abrir-carrito").addEventListener("click", () => {
    document.getElementById("panel-carrito").classList.remove("oculto");
});
document.getElementById("cerrar-carrito").addEventListener("click", () => {
    document.getElementById("panel-carrito").classList.add("oculto");
});
document.getElementById("btn-limpiar").addEventListener("click", () => {
    carrito = [];
    document.getElementById("mensaje-orden").classList.add("oculto");
    renderCarrito();
});
document.getElementById("form-pedido").addEventListener("submit", (e) => {
    e.preventDefault();
    if (carrito.length === 0) return;
    const nombre = document.getElementById("cliente-nombre").value;
    const ciudad = document.getElementById("cliente-ciudad").value;
    const numOrden = "PG-" + Math.floor(100000 + Math.random() * 900000);
    const total = document.getElementById("total-pedido").textContent;
    const msg = document.getElementById("mensaje-orden");
    msg.innerHTML = `<strong>Orden ${numOrden} registrada</strong><br>Cliente: ${nombre} (${ciudad})<br>Total: ${total}`;
    msg.classList.remove("oculto");
    carrito = [];
    renderCarrito();
    e.target.reset();
});

renderCatalogo();
renderCarrito();


function renderVitrinaEspeciales() {
  const cont = document.getElementById("vitrina-grid");
  if (!cont || typeof productos === "undefined") return;

  const skusDestacados = [
    "PG-JUE-GTA6", "PG-JUE-PS8", "PG-JUE-XB4", "PG-JUE-RE9",
    "PG-JUE-ER1", "PG-JUE-WUK1", "PG-JUE-PS3", "PG-JUE-PS4"
  ];
  let lista = productos.filter(p => skusDestacados.includes(p.sku));
  if (lista.length < 4) {
    lista = productos.filter(p => p.categoria === "Juegos en Oferta" || /edici[oó]n|special|pro|oled|gold/i.test(p.nombre)).slice(0, 6);
  } else {
    lista = lista.slice(0, 6);
  }

  cont.innerHTML = lista.map(p => `
    <article class="vitrina-card">
      <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.onerror=null;this.src='img/ps5.jpg';">
      <div class="vitrina-body">
        <span class="vitrina-tag">${p.etiqueta || p.categoria}</span>
        <h3 class="vitrina-title">${p.nombre}</h3>
        <div class="vitrina-price">$${Number(p.precio).toLocaleString("es-CO")} COP</div>
        <div class="vitrina-actions">
          <button type="button" class="btn-secondary" onclick="verDetalle('${p.sku}')">Detalles</button>
          <button type="button" class="btn-primary" onclick="agregarAlCarrito('${p.sku}')">Agregar</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderVitrinaEspeciales);
if (document.readyState !== "loading") {
  renderVitrinaEspeciales();
}

// === CARRUSEL ENEBA FLECHAS ===
(function() {
  function conectarFlechasCarrusel() {
    var grid = document.getElementById("vitrina-grid");
    var prev = document.getElementById("vitrina-prev");
    var next = document.getElementById("vitrina-next");
    if (!grid) return;

    var cards = grid.querySelectorAll(".vitrina-card");
    cards.forEach(function(card) {
      if (!card.hasAttribute("tabindex")) {
        card.setAttribute("tabindex", "0");
      }
    });

    if (prev && !prev.dataset.carruselBound) {
      prev.dataset.carruselBound = "1";
      prev.addEventListener("click", function() {
        grid.scrollBy({ left: -520, behavior: "smooth" });
      });
    }

    if (next && !next.dataset.carruselBound) {
      next.dataset.carruselBound = "1";
      next.addEventListener("click", function() {
        grid.scrollBy({ left: 520, behavior: "smooth" });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      conectarFlechasCarrusel();
      setTimeout(conectarFlechasCarrusel, 150);
    });
  } else {
    conectarFlechasCarrusel();
    setTimeout(conectarFlechasCarrusel, 150);
  }
})();
// === FIN CARRUSEL ENEBA FLECHAS ===

// === ATAJOS BARRA SUPERIOR ===
(function() {
  function vincularAtajosHeader() {
    var botones = document.querySelectorAll("[data-cat-jump]");
    botones.forEach(function(btn) {
      if (btn.dataset.jumpBound) return;
      btn.dataset.jumpBound = "1";
      btn.addEventListener("click", function() {
        var cat = btn.getAttribute("data-cat-jump");
        var selectCat = document.querySelector('select[id*="cat" i], select[id*="categoria" i], #filtro-categoria, #categoriaSelect');
        if (!selectCat) {
          var selects = document.querySelectorAll("select");
          if (selects.length > 0) selectCat = selects[0];
        }
        if (selectCat && cat && cat !== "all") {
          var opciones = Array.from(selectCat.options);
          var match = opciones.find(function(o) {
            return o.value.toLowerCase().indexOf(cat.toLowerCase()) !== -1 ||
                   o.text.toLowerCase().indexOf(cat.toLowerCase()) !== -1;
          });
          if (match) {
            selectCat.value = match.value;
            selectCat.dispatchEvent(new Event("change", { bubbles: true }));
          }
        } else if (selectCat && cat === "all") {
          var primera = selectCat.options[0];
          if (primera) {
            selectCat.value = primera.value;
            selectCat.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
        var destino = document.getElementById("catalogo-seccion") || document.querySelector("main");
        if (destino) {
          destino.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", vincularAtajosHeader);
  } else {
    vincularAtajosHeader();
  }
})();
// === FIN ATAJOS BARRA SUPERIOR ===

// === OFERTAS PRECIO ANTERIOR Y DESCUENTO ===
(function() {
  var aplicando = false;
  var obs = null;

  function formatearCOP(num) {
    return "$" + Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " COP";
  }

  function aplicarPreciosOferta() {
    if (aplicando) return;
    aplicando = true;

    try {
      if (obs) obs.disconnect();

      var sec = document.getElementById("vitrina-especiales");
      if (!sec) {
        var headings = document.querySelectorAll("h1, h2, h3, h4");
        for (var i = 0; i < headings.length; i++) {
          if ((headings[i].textContent || "").indexOf("Ofertas y Ediciones Especiales") !== -1) {
            sec = headings[i].closest("section") || headings[i].parentElement;
            break;
          }
        }
      }
      if (!sec) return;

      var candidatos = sec.querySelectorAll("article, .card, .producto, .item, [class*='card'], [class*='item'], div");
      candidatos.forEach(function(el) {
        if (el.dataset.pgPriceDone === "1") return;
        if (el.querySelector(".pg-price-wrap")) {
          el.dataset.pgPriceDone = "1";
          return;
        }

        var nodos = el.querySelectorAll("p, span, strong, b, div, small");
        for (var j = 0; j < nodos.length; j++) {
          var n = nodos[j];
          if (n.children.length > 0) continue;
          if (n.closest(".pg-price-wrap")) continue;
          var txt = (n.textContent || "").trim();
          if (txt.indexOf("COP") !== -1 && txt.indexOf("$") !== -1 && txt.length < 35) {
            var digitos = txt.replace(/[^0-9]/g, "");
            var precioActual = parseInt(digitos, 10);
            if (!precioActual || precioActual < 1000) continue;

            var pct = 20;
            var precioAnterior = Math.round((precioActual / (1 - pct / 100)) / 1000) * 1000;
            if (precioAnterior <= precioActual) {
              precioAnterior = precioActual + 40000;
            }

            var wrap = document.createElement("div");
            wrap.className = "pg-price-wrap";

            var oldEl = document.createElement("span");
            oldEl.className = "pg-price-old";
            oldEl.textContent = formatearCOP(precioAnterior);

            var saleEl = document.createElement("span");
            saleEl.className = "pg-price-sale";
            saleEl.textContent = formatearCOP(precioActual);

            var tagEl = document.createElement("span");
            tagEl.className = "pg-discount-tag";
            tagEl.textContent = "-" + pct + "%";

            wrap.appendChild(oldEl);
            wrap.appendChild(saleEl);
            wrap.appendChild(tagEl);

            n.replaceWith(wrap);
            el.dataset.pgPriceDone = "1";
            break;
          }
        }
      });
    } finally {
      aplicando = false;
      if (obs && document.body) {
        obs.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  var timer = null;
  function programarActualizacion() {
    if (aplicando) return;
    clearTimeout(timer);
    timer = setTimeout(aplicarPreciosOferta, 120);
  }

  function iniciarOfertas() {
    aplicarPreciosOferta();
    obs = new MutationObserver(function(mutations) {
      if (aplicando) return;
      for (var k = 0; k < mutations.length; k++) {
        var target = mutations[k].target;
        if (target && target.closest && target.closest(".pg-price-wrap")) {
          return;
        }
      }
      programarActualizacion();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarOfertas);
  } else {
    iniciarOfertas();
  }
})();
// === FIN OFERTAS PRECIO ANTERIOR Y DESCUENTO ===

// === NOTIFICACION CORREO ORDEN ===
(function() {
  var ultimoDetalleCache = [];
  var ultimoCorreoCache = "";
  var ultimoNombreCache = "";

  function esCorreoValido(v) {
    return typeof v === "string" && v.indexOf("@") !== -1 && v.indexOf(".") !== -1;
  }

  function leerCorreoActual() {
    var inputs = document.querySelectorAll("input, textarea");
    for (var i = 0; i < inputs.length; i++) {
      var el = inputs[i];
      var ph = (el.placeholder || "").toLowerCase();
      var tp = (el.type || "").toLowerCase();
      var nm = (el.name || "").toLowerCase();
      var id = (el.id || "").toLowerCase();
      var lbl = (el.getAttribute("aria-label") || "").toLowerCase();
      var val = (el.value || "").trim();

      if (
        tp === "email" ||
        ph.indexOf("correo") !== -1 || ph.indexOf("email") !== -1 ||
        nm.indexOf("correo") !== -1 || nm.indexOf("email") !== -1 ||
        id.indexOf("correo") !== -1 || id.indexOf("email") !== -1 ||
        lbl.indexOf("correo") !== -1 || lbl.indexOf("email") !== -1
      ) {
        if (val) {
          ultimoCorreoCache = val;
          return val;
        }
      }
    }

    for (var j = 0; j < inputs.length; j++) {
      var v = (inputs[j].value || "").trim();
      if (esCorreoValido(v)) {
        ultimoCorreoCache = v;
        return v;
      }
    }

    return ultimoCorreoCache || "";
  }

  function leerNombreActual() {
    var inputs = document.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) {
      var ph = (inputs[i].placeholder || "").toLowerCase();
      var nm = (inputs[i].name || "").toLowerCase();
      var id = (inputs[i].id || "").toLowerCase();
      var val = (inputs[i].value || "").trim();
      if (ph.indexOf("nombre") !== -1 || nm.indexOf("nombre") !== -1 || id.indexOf("nombre") !== -1) {
        if (val) {
          ultimoNombreCache = val;
          return val;
        }
      }
    }
    return ultimoNombreCache || "";
  }

  function capturarItemsActivos() {
    var items = [];
    var filas = document.querySelectorAll("#carrito li, #carrito tr, .carrito-item, .cart-item, [class*='cart'] li, [class*='carrito'] li");
    filas.forEach(function(el) {
      var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      var low = txt.toLowerCase();
      if (
        txt &&
        txt.length > 2 &&
        low.indexOf("vaciar") === -1 &&
        low.indexOf("carrito está vacío") === -1 &&
        low.indexOf("carrito esta vacio") === -1 &&
        low.indexOf("total a pagar") === -1
      ) {
        items.push(txt);
      }
    });
    if (items.length > 0) {
      ultimoDetalleCache = items;
    }
    return items.length > 0 ? items : ultimoDetalleCache;
  }

  function mostrarComprobanteCorreo() {
    var correo = leerCorreoActual();
    var nombre = leerNombreActual();
    var bodyText = document.body.innerText || "";

    var matchPG = bodyText.match(/\b(PG-\d+)\b/i);
    var matchTotal = bodyText.match(/Total[:\s]+(\$[\d.,]+\s*COP)/i);

    if (!matchPG && !matchTotal && !correo) return;

    var ordenCodigo = matchPG ? matchPG[1].toUpperCase() : "ORDEN REGISTRADA";
    var totalTexto = matchTotal ? matchTotal[1] : "Ver resumen";
    var items = capturarItemsActivos();
    var detalleArticulos = items.length ? items.join(" | ") : "Artículos incluidos en la orden";

    var boxId = "pg-email-notificacion";
    var box = document.getElementById(boxId);

    if (!box) {
      box = document.createElement("div");
      box.id = boxId;
      box.className = "pg-email-box";
      var buttons = document.querySelectorAll("button");
      var targetParent = null;
      for (var i = 0; i < buttons.length; i++) {
        var t = (buttons[i].textContent || "").toLowerCase();
        if (t.indexOf("generar orden") !== -1 || t.indexOf("generar pedido") !== -1) {
          targetParent = buttons[i].parentElement;
          break;
        }
      }
      if (targetParent && targetParent.parentElement) {
        targetParent.parentElement.appendChild(box);
      } else {
        document.body.appendChild(box);
      }
    }

    var estadoCorreo = correo
      ? ("Notificación enviada / lista para <strong>" + correo + "</strong>")
      : "No se detectó correo en el campo (escribe tu correo antes de generar)";

    box.innerHTML =
      "<div class='pg-email-title'>" + estadoCorreo + "</div>" +
      "<div class='pg-email-line'><span>Orden:</span> <b>" + ordenCodigo + "</b>" + (nombre ? " — " + nombre : "") + "</div>" +
      "<div class='pg-email-line'><span>Detalle:</span> " + detalleArticulos + "</div>" +
      "<div class='pg-email-line'><span>Valor:</span> <b class='pg-email-total'>" + totalTexto + "</b></div>";

    if (correo && window.fetch) {
      try {
        fetch("/api/notificar-orden", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orden: ordenCodigo,
            nombre: nombre,
            correo: correo,
            items: items,
            total: totalTexto
          })
        }).catch(function() {});
      } catch (e) {}
    }
  }

  document.addEventListener("input", function() {
    leerCorreoActual();
    leerNombreActual();
  });

  document.addEventListener("click", function(ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    var txt = (btn.textContent || "").toLowerCase();
    if (txt.indexOf("agregar") !== -1) {
      setTimeout(capturarItemsActivos, 120);
    }
    if (txt.indexOf("generar orden") !== -1 || txt.indexOf("generar pedido") !== -1) {
      leerCorreoActual();
      leerNombreActual();
      capturarItemsActivos();
      setTimeout(mostrarComprobanteCorreo, 240);
    }
  });
})();
// === FIN NOTIFICACION CORREO ORDEN ===

// === AUTH Y CRUD POSTGRES ===
(function() {
  var STORAGE_KEY = "pg_sesion_usuario";
  var usuarioActual = null;

  try {
    usuarioActual = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch (e) {
    usuarioActual = null;
  }

  function guardarSesion(u) {
    usuarioActual = u;
    try {
      if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    renderizarPanel();
  }

  function crearEstilos() {
    if (document.getElementById("pg-auth-crud-styles")) return;
    var st = document.createElement("style");
    st.id = "pg-auth-crud-styles";
    st.textContent = `
      #pg-account-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: #0d131a;
        border: 1px solid #1f3347;
        border-radius: 10px;
        padding: 10px 14px;
        margin: 14px auto;
        max-width: 1200px;
        color: #e6edf3;
        font-family: inherit;
      }
      #pg-account-bar button, #pg-auth-crud-panel button {
        background: #107c10;
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 7px 12px;
        cursor: pointer;
        font-weight: 600;
      }
      #pg-account-bar button.sec, #pg-auth-crud-panel button.sec {
        background: #1b3a57;
      }
      #pg-auth-crud-panel button.del {
        background: #8b1e24;
      }
      #pg-auth-crud-panel {
        display: none;
        background: #0d131a;
        border: 1px solid #1f3347;
        border-radius: 10px;
        padding: 16px;
        margin: 12px auto;
        max-width: 1200px;
        color: #e6edf3;
      }
      .pg-grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 16px;
      }
      .pg-box {
        background: #121b24;
        border: 1px solid #22384d;
        border-radius: 8px;
        padding: 12px;
      }
      .pg-box input, .pg-box select {
        width: 100%;
        box-sizing: border-box;
        margin: 6px 0;
        padding: 8px;
        border-radius: 6px;
        border: 1px solid #2d4963;
        background: #0a0f14;
        color: #fff;
      }
      .pg-msg {
        margin-top: 8px;
        font-size: 0.92rem;
        color: #4ade80;
      }
      .pg-err {
        color: #f87171;
      }
      table.pg-crud-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 10px;
        font-size: 0.92rem;
      }
      table.pg-crud-table th, table.pg-crud-table td {
        border-bottom: 1px solid #22384d;
        padding: 8px 6px;
        text-align: left;
      }
    `;
    document.head.appendChild(st);
  }

  function cargarProductosDB() {
    var tbody = document.getElementById("pg-crud-tbody");
    if (!tbody) return;
    fetch("/api/productos")
      .then(function(r) { return r.json(); })
      .then(function(rows) {
        if (!Array.isArray(rows)) return;
        tbody.innerHTML = "";
        rows.forEach(function(p) {
          var tr = document.createElement("tr");
          tr.innerHTML =
            "<td>" + p.id + "</td>" +
            "<td>" + (p.sku || "") + "</td>" +
            "<td>" + p.nombre + "</td>" +
            "<td>$" + Number(p.precio).toLocaleString("es-CO") + "</td>" +
            "<td>" + p.stock + "</td>" +
            "<td>" +
              "<button type='button' class='sec' data-edit='" + p.id + "' data-nombre='" + encodeURIComponent(p.nombre) + "' data-precio='" + p.precio + "' data-stock='" + p.stock + "'>Editar</button> " +
              "<button type='button' class='del' data-del='" + p.id + "'>Borrar</button>" +
            "</td>";
          tbody.appendChild(tr);
        });
      })
      .catch(function() {});
  }

  function renderizarPanel() {
    crearEstilos();
    var bar = document.getElementById("pg-account-bar");
    var panel = document.getElementById("pg-auth-crud-panel");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "pg-account-bar";
      document.body.insertBefore(bar, document.body.firstChild);
    }
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "pg-auth-crud-panel";
      bar.insertAdjacentElement("afterend", panel);
    }

    if (usuarioActual) {
      bar.innerHTML =
        "<div>Sesión activa: <strong>" + usuarioActual.nombre_completo + "</strong> (" + usuarioActual.correo + ")</div>" +
        "<div>" +
          "<button type='button' id='pg-btn-toggle-panel'>CRUD Productos (PostgreSQL)</button> " +
          "<button type='button' class='sec' id='pg-btn-logout'>Cerrar sesión</button>" +
        "</div>";
    } else {
      bar.innerHTML =
        "<div>Cuenta de usuario y catálogo en <strong>PostgreSQL</strong></div>" +
        "<div><button type='button' id='pg-btn-toggle-panel'>Iniciar sesión / Registrarse / CRUD</button></div>";
    }

    panel.innerHTML =
      "<div class='pg-grid-2'>" +
        "<div class='pg-box'>" +
          "<h3>Iniciar sesión</h3>" +
          "<input id='pg-login-correo' type='email' placeholder='Correo electrónico'>" +
          "<input id='pg-login-pass' type='password' placeholder='Contraseña'>" +
          "<button type='button' id='pg-btn-login'>Entrar</button>" +
          "<div id='pg-auth-msg' class='pg-msg'></div>" +
        "</div>" +
        "<div class='pg-box'>" +
          "<h3>Registrarse (guarda en PostgreSQL)</h3>" +
          "<input id='pg-reg-nombre' type='text' placeholder='Nombre completo'>" +
          "<input id='pg-reg-correo' type='email' placeholder='Correo electrónico'>" +
          "<input id='pg-reg-ciudad' type='text' placeholder='Ciudad (ej. Pamplona)'>" +
          "<input id='pg-reg-pass' type='password' placeholder='Contraseña'>" +
          "<button type='button' id='pg-btn-register'>Crear cuenta</button>" +
        "</div>" +
      "</div>" +
      "<div class='pg-box' style='margin-top:14px;'>" +
        "<h3>CRUD de Productos (PostgreSQL)</h3>" +
        "<input id='pg-prod-id' type='hidden'>" +
        "<div class='pg-grid-2'>" +
          "<input id='pg-prod-nombre' type='text' placeholder='Nombre del producto'>" +
          "<input id='pg-prod-precio' type='number' placeholder='Precio (ej. 180000)'>" +
          "<input id='pg-prod-stock' type='number' placeholder='Stock (ej. 10)'>" +
          "<input id='pg-prod-sku' type='text' placeholder='SKU (opcional)'>" +
        "</div>" +
        "<button type='button' id='pg-btn-save-prod'>Guardar producto</button> " +
        "<button type='button' class='sec' id='pg-btn-clear-prod'>Limpiar</button>" +
        "<div id='pg-crud-msg' class='pg-msg'></div>" +
        "<table class='pg-crud-table'>" +
          "<thead><tr><th>ID</th><th>SKU</th><th>Nombre</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead>" +
          "<tbody id='pg-crud-tbody'></tbody>" +
        "</table>" +
      "</div>";

    cargarProductosDB();
  }

  document.addEventListener("click", function(ev) {
    var t = ev.target;
    if (!t) return;

    if (t.id === "pg-btn-toggle-panel") {
      var p = document.getElementById("pg-auth-crud-panel");
      if (p) p.style.display = (p.style.display === "block") ? "none" : "block";
    }

    if (t.id === "pg-btn-logout") {
      guardarSesion(null);
    }

    if (t.id === "pg-btn-register") {
      var nombre = document.getElementById("pg-reg-nombre").value.trim();
      var correo = document.getElementById("pg-reg-correo").value.trim();
      var ciudad = document.getElementById("pg-reg-ciudad").value.trim();
      var password = document.getElementById("pg-reg-pass").value;
      var msg = document.getElementById("pg-auth-msg");

      fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre_completo: nombre, correo: correo, ciudad: ciudad, password: password })
      })
        .then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
        .then(function(res) {
          if (!res.ok) {
            msg.className = "pg-msg pg-err";
            msg.textContent = res.d.error || "No se pudo registrar.";
            return;
          }
          msg.className = "pg-msg";
          msg.textContent = "Usuario registrado en PostgreSQL: " + res.d.usuario.correo;
          guardarSesion(res.d.usuario);
        })
        .catch(function() {
          msg.className = "pg-msg pg-err";
          msg.textContent = "Error de conexión con la API.";
        });
    }

    if (t.id === "pg-btn-login") {
      var lCorreo = document.getElementById("pg-login-correo").value.trim();
      var lPass = document.getElementById("pg-login-pass").value;
      var lMsg = document.getElementById("pg-auth-msg");

      fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: lCorreo, password: lPass })
      })
        .then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
        .then(function(res) {
          if (!res.ok) {
            lMsg.className = "pg-msg pg-err";
            lMsg.textContent = res.d.error || "Credenciales inválidas.";
            return;
          }
          lMsg.className = "pg-msg";
          lMsg.textContent = "Bienvenido, " + res.d.usuario.nombre_completo;
          guardarSesion(res.d.usuario);
        })
        .catch(function() {
          lMsg.className = "pg-msg pg-err";
          lMsg.textContent = "Error de conexión con la API.";
        });
    }

    if (t.id === "pg-btn-save-prod") {
      var pid = document.getElementById("pg-prod-id").value;
      var pNombre = document.getElementById("pg-prod-nombre").value.trim();
      var pPrecio = document.getElementById("pg-prod-precio").value;
      var pStock = document.getElementById("pg-prod-stock").value;
      var pSku = document.getElementById("pg-prod-sku").value.trim();
      var cMsg = document.getElementById("pg-crud-msg");

      var url = pid ? ("/api/productos/" + pid) : "/api/productos";
      var method = pid ? "PUT" : "POST";

      fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: pNombre, precio: pPrecio, stock: pStock, sku: pSku })
      })
        .then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
        .then(function(res) {
          if (!res.ok) {
            cMsg.className = "pg-msg pg-err";
            cMsg.textContent = res.d.error || "Error guardando producto.";
            return;
          }
          cMsg.className = "pg-msg";
          cMsg.textContent = pid ? "Producto actualizado en PostgreSQL." : "Producto creado en PostgreSQL.";
          document.getElementById("pg-prod-id").value = "";
          document.getElementById("pg-prod-nombre").value = "";
          document.getElementById("pg-prod-precio").value = "";
          document.getElementById("pg-prod-stock").value = "";
          document.getElementById("pg-prod-sku").value = "";
          cargarProductosDB();
        });
    }

    if (t.id === "pg-btn-clear-prod") {
      document.getElementById("pg-prod-id").value = "";
      document.getElementById("pg-prod-nombre").value = "";
      document.getElementById("pg-prod-precio").value = "";
      document.getElementById("pg-prod-stock").value = "";
      document.getElementById("pg-prod-sku").value = "";
    }

    if (t.getAttribute && t.getAttribute("data-edit")) {
      document.getElementById("pg-prod-id").value = t.getAttribute("data-edit");
      document.getElementById("pg-prod-nombre").value = decodeURIComponent(t.getAttribute("data-nombre") || "");
      document.getElementById("pg-prod-precio").value = t.getAttribute("data-precio") || "";
      document.getElementById("pg-prod-stock").value = t.getAttribute("data-stock") || "";
    }

    if (t.getAttribute && t.getAttribute("data-del")) {
      var delId = t.getAttribute("data-del");
      fetch("/api/productos/" + delId, { method: "DELETE" })
        .then(function() { cargarProductosDB(); });
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderizarPanel);
  } else {
    renderizarPanel();
  }
})();
// === FIN AUTH Y CRUD POSTGRES ===
