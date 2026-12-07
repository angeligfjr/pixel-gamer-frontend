function crearImagenTarjeta(c1, c2, accent, etiquetaTop, titulo, subtitulo, estilo = "box") {
    const clean = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    let iconoSvg = "";

    if (estilo === "xbox-logo") {
        iconoSvg = `
            <circle cx="485" cy="115" r="78" fill="none" stroke="#ffffff" stroke-width="7"/>
            <path d="M442 66c22-14 64-14 86 0-22 18-48 48-66 86-14-28-22-56-20-86z" fill="#ffffff"/>
            <path d="M528 66c2 30-6 58-20 86-18-38-44-68-66-86 22-14 64-14 86 0z" fill="#ffffff" fill-opacity="0.85"/>
        `;
    } else if (estilo === "ps-logo") {
        iconoSvg = `
            <rect x="415" y="48" width="145" height="96" rx="16" fill="#091526" fill-opacity="0.65" stroke="#fbbf24" stroke-width="3"/>
            <text x="435" y="106" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900">PS</text>
            <text x="492" y="104" fill="#fbbf24" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800">PLUS</text>
        `;
    } else {
        iconoSvg = `
            <rect x="425" y="45" width="135" height="90" rx="14" fill="#09090b" fill-opacity="0.55" stroke="${accent}" stroke-width="3"/>
            <circle cx="470" cy="90" r="18" fill="none" stroke="${accent}" stroke-width="3"/>
            <circle cx="515" cy="90" r="18" fill="none" stroke="${accent}" stroke-width="3"/>
        `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${c1}"/>
                <stop offset="65%" stop-color="${c2}"/>
                <stop offset="100%" stop-color="#09090b"/>
            </linearGradient>
        </defs>
        <rect width="600" height="360" rx="18" fill="url(#g)"/>
        <rect x="18" y="18" width="564" height="324" rx="14" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="2"/>
        <rect x="38" y="38" width="175" height="30" rx="6" fill="#09090b" fill-opacity="0.75"/>
        <text x="50" y="58" fill="${accent}" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700">${clean(etiquetaTop)}</text>
        ${iconoSvg}
        <text x="38" y="232" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="33" font-weight="900">${clean(titulo)}</text>
        <text x="38" y="272" fill="${accent}" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700">${clean(subtitulo)}</text>
        <text x="38" y="314" fill="#e4e4e7" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600">PIXEL GAMER &amp; TECH</text>
    </svg>`;

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const productos = [
    // Membresías
    { sku: "PG-MEM-XGP", nombre: "Xbox Game Pass Ultimate (3 Meses)", categoria: "Membresías", precio: 135000, stock: 50, imagen: crearImagenTarjeta("#107c10", "#064006", "#ffffff", "PG-MEM-XGP", "XBOX GAME PASS", "LOGO BLANCO • FONDO VERDE", "xbox-logo"), etiqueta: "Verde + Logo Blanco", specs: ["Tarjeta digital Xbox Game Pass Ultimate", "Acceso a catálogo en Xbox Series X|S, Xbox One y PC", "Incluye EA Play y multijugador online"] },
    { sku: "PG-MEM-PSP", nombre: "PlayStation Plus Deluxe / Extra (3 Meses)", categoria: "Membresías", precio: 145000, stock: 45, imagen: crearImagenTarjeta("#003791", "#091526", "#fbbf24", "PG-MEM-PSP", "PLAYSTATION PLUS", "DELUXE / EXTRA • PS5 & PS4", "ps-logo"), etiqueta: "PS Plus", specs: ["Suscripción PlayStation Plus para PS5 y PS4", "Catálogo de juegos descargables y pruebas", "Juego online y guardado en la nube"] },

    // Consolas PlayStation
    { sku: "PG-CON-PS5", nombre: "Consola PlayStation 5 (Edición Disco / Slim)", categoria: "Consolas", precio: 2550000, stock: 7, imagen: crearImagenTarjeta("#1d4ed8", "#090d16", "#60a5fa", "PG-CON-PS5", "PLAYSTATION 5", "ULTRA HD • SSD 1TB", "ps-logo"), etiqueta: "PS5", specs: ["SSD ultrarrápido de 1TB", "Soporte 4K hasta 120Hz y Ray Tracing", "Control inalámbrico DualSense"] },
    { sku: "PG-CON-PS4", nombre: "Consola PlayStation 4 Slim / Pro 1TB", categoria: "Consolas", precio: 1180000, stock: 10, imagen: crearImagenTarjeta("#1e3a8a", "#090d16", "#93c5fd", "PG-CON-PS4", "PLAYSTATION 4", "SLIM / PRO • 1TB", "ps-logo"), etiqueta: "PS4", specs: ["Almacenamiento de 1TB", "Resolución Full HD 1080p / 4K escalado en Pro", "Incluye control DualShock 4"] },
    { sku: "PG-CON-PS3", nombre: "Consola PlayStation 3 Super Slim / Slim", categoria: "Consolas", precio: 520000, stock: 8, imagen: crearImagenTarjeta("#312e81", "#090d16", "#a5b4fc", "PG-CON-PS3", "PLAYSTATION 3", "SUPER SLIM / SLIM • HD", "ps-logo"), etiqueta: "PS3", specs: ["Procesador Cell Broadband Engine", "Salida HDMI HD hasta 1080p", "Catálogo clásico PlayStation 3"] },

    // Consolas Xbox
    { sku: "PG-CON-XSX", nombre: "Consola Xbox Series X 1TB 4K", categoria: "Consolas", precio: 2480000, stock: 6, imagen: crearImagenTarjeta("#15803d", "#090d0b", "#4ade80", "PG-CON-XSX", "XBOX SERIES X", "4K 120FPS • 1TB NVME SSD", "xbox-logo"), etiqueta: "Series X", specs: ["12 teraflops de potencia gráfica", "SSD NVMe de 1TB y lector 4K UHD", "Compatible con Game Pass"] },
    { sku: "PG-CON-XSS", nombre: "Consola Xbox Series S 512GB / 1TB Digital", categoria: "Consolas", precio: 1420000, stock: 11, imagen: crearImagenTarjeta("#16a34a", "#090d0b", "#86efac", "PG-CON-XSS", "XBOX SERIES S", "1440P DIGITAL • COMPACTA", "xbox-logo"), etiqueta: "Series S", specs: ["Diseño compacto 100% digital", "Hasta 120 FPS y Ray Tracing", "Ideal para Game Pass"] },
    { sku: "PG-CON-XOX", nombre: "Consola Xbox One X 1TB 4K", categoria: "Consolas", precio: 1150000, stock: 5, imagen: crearImagenTarjeta("#166534", "#090d0b", "#22c55e", "PG-CON-XOX", "XBOX ONE X", "TRUE 4K • 6 TFLOPS", "xbox-logo"), etiqueta: "One X", specs: ["6 teraflops con 12GB GDDR5", "Soporte 4K nativo y HDR10", "Retrocompatible con Xbox One y 360"] },
    { sku: "PG-CON-XOS", nombre: "Consola Xbox One S 1TB", categoria: "Consolas", precio: 890000, stock: 9, imagen: crearImagenTarjeta("#15803d", "#090d0b", "#86efac", "PG-CON-XOS", "XBOX ONE S", "4K HDR • 1TB", "xbox-logo"), etiqueta: "One S", specs: ["Reproducción multimedia 4K HDR", "Almacenamiento de 1TB", "Incluye control inalámbrico"] },
    { sku: "PG-CON-XOF", nombre: "Consola Xbox One Fat Original 500GB/1TB", categoria: "Consolas", precio: 740000, stock: 7, imagen: crearImagenTarjeta("#14532d", "#090d0b", "#4ade80", "PG-CON-XOF", "XBOX ONE FAT", "EDICION ORIGINAL • 500GB/1TB", "xbox-logo"), etiqueta: "One Fat", specs: ["Modelo original Xbox One", "Salida HDMI y puertos USB", "Amplia biblioteca de juegos"] },
    { sku: "PG-CON-360", nombre: "Consola Xbox 360 Slim / E", categoria: "Consolas", precio: 460000, stock: 12, imagen: crearImagenTarjeta("#16a34a", "#090d0b", "#bbf7d0", "PG-CON-360", "XBOX 360", "CLASICA HD • SLIM / E", "xbox-logo"), etiqueta: "Xbox 360", specs: ["Salida HDMI 1080p", "Catálogo clásico de Xbox 360", "Incluye control y fuente"] },

    // Procesadores
    { sku: "PG-CPU-R5", nombre: "AMD Ryzen 5 5600X (AM4, 6 Núcleos)", categoria: "Procesadores", precio: 580000, stock: 16, imagen: crearImagenTarjeta("#dc2626", "#14090a", "#f87171", "PG-CPU-R5", "RYZEN 5 5600X", "AMD AM4 • 6 NUCLEOS / 12 HILOS"), etiqueta: "AMD AM4", specs: ["6 núcleos / 12 hilos hasta 4.6 GHz", "35MB caché total", "Socket AM4"] },
    { sku: "PG-CPU-R7", nombre: "AMD Ryzen 7 7800X3D (AM5, 3D V-Cache)", categoria: "Procesadores", precio: 1790000, stock: 8, imagen: crearImagenTarjeta("#b91c1c", "#14090a", "#fca5a5", "PG-CPU-R7", "RYZEN 7 7800X3D", "3D V-CACHE • GAMING AM5"), etiqueta: "Top Gaming", specs: ["8 núcleos / 16 hilos con 3D V-Cache", "Plataforma AM5 DDR5", "Alto rendimiento en juegos"] },
    { sku: "PG-CPU-I5", nombre: "Intel Core i5-14600KF (LGA1700, 14 Núcleos)", categoria: "Procesadores", precio: 1190000, stock: 12, imagen: crearImagenTarjeta("#2563eb", "#090d16", "#60a5fa", "PG-CPU-I5", "CORE I5-14600KF", "INTEL LGA1700 • 14 NUCLEOS"), etiqueta: "Intel 14a Gen", specs: ["14 núcleos / 20 hilos hasta 5.3 GHz", "Socket LGA1700", "Multiplicador desbloqueado"] },
    { sku: "PG-CPU-I7", nombre: "Intel Core i7-14700F (LGA1700, 20 Núcleos)", categoria: "Procesadores", precio: 1580000, stock: 7, imagen: crearImagenTarjeta("#1d4ed8", "#090d16", "#93c5fd", "PG-CPU-I7", "CORE I7-14700F", "INTEL LGA1700 • 20 NUCLEOS"), etiqueta: "Alto Rendimiento", specs: ["20 núcleos / 28 hilos hasta 5.4 GHz", "Socket LGA1700", "Ideal para gaming y trabajo"] },

    // Tarjetas Gráficas
    { sku: "PG-GPU-4060", nombre: "NVIDIA GeForce RTX 4060 8GB GDDR6", categoria: "Tarjetas Gráficas", precio: 1450000, stock: 12, imagen: crearImagenTarjeta("#16a34a", "#0a120c", "#4ade80", "PG-GPU-4060", "GEFORCE RTX 4060", "NVIDIA 8GB GDDR6 • DLSS 3"), etiqueta: "RTX 4060", specs: ["8GB GDDR6 128-bit", "DLSS 3 y Frame Generation", "Fuente recomendada 550W"] },
    { sku: "PG-GPU-4070S", nombre: "NVIDIA GeForce RTX 4070 SUPER 12GB", categoria: "Tarjetas Gráficas", precio: 2790000, stock: 6, imagen: crearImagenTarjeta("#15803d", "#0a120c", "#86efac", "PG-GPU-4070S", "RTX 4070 SUPER", "NVIDIA 12GB GDDR6X • RAY TRACING"), etiqueta: "RTX 4070 SUPER", specs: ["12GB GDDR6X 192-bit", "Ray Tracing y DLSS 3", "Ideal para 1440p"] },
    { sku: "PG-GPU-7600", nombre: "AMD Radeon RX 7600 8GB GDDR6", categoria: "Tarjetas Gráficas", precio: 1290000, stock: 10, imagen: crearImagenTarjeta("#dc2626", "#14090a", "#f87171", "PG-GPU-7600", "RADEON RX 7600", "AMD RDNA 3 • 8GB GDDR6"), etiqueta: "RX 7600", specs: ["8GB GDDR6 arquitectura RDNA 3", "Soporte AMD FSR", "HDMI 2.1 y DisplayPort 2.1"] },
    { sku: "PG-GPU-7800XT", nombre: "AMD Radeon RX 7800 XT 16GB GDDR6", categoria: "Tarjetas Gráficas", precio: 2290000, stock: 5, imagen: crearImagenTarjeta("#b91c1c", "#14090a", "#fca5a5", "PG-GPU-7800XT", "RADEON RX 7800 XT", "AMD RDNA 3 • 16GB GDDR6"), etiqueta: "RX 7800 XT", specs: ["16GB GDDR6 bus 256-bit", "Gran capacidad de VRAM", "Gaming QHD de alto FPS"] },

    // Motherboards
    { sku: "PG-MB-B550", nombre: "Motherboard B550M Pro AM4 DDR4", categoria: "Motherboards", precio: 490000, stock: 14, imagen: crearImagenTarjeta("#ef4444", "#121216", "#f87171", "PG-MB-B550", "MOTHERBOARD B550", "SOCKET AM4 • PCIE 4.0 / M.2"), etiqueta: "B550 AM4", specs: ["Compatible con Ryzen 5000", "PCIe 4.0 x16 y M.2 NVMe", "4 slots DDR4"] },
    { sku: "PG-MB-B650", nombre: "Motherboard B650 WiFi AM5 DDR5", categoria: "Motherboards", precio: 840000, stock: 9, imagen: crearImagenTarjeta("#dc2626", "#121216", "#fca5a5", "PG-MB-B650", "MOTHERBOARD B650", "SOCKET AM5 • DDR5 / WIFI 6"), etiqueta: "B650 AM5", specs: ["Compatible con Ryzen 7000/8000/9000", "Memoria DDR5 y Wi-Fi 6", "Ranuras M.2 de alta velocidad"] },
    { sku: "PG-MB-Z790", nombre: "Motherboard Z790 LGA1700 DDR5", categoria: "Motherboards", precio: 1090000, stock: 6, imagen: crearImagenTarjeta("#3b82f6", "#0b111e", "#93c5fd", "PG-MB-Z790", "MOTHERBOARD Z790", "SOCKET LGA1700 • DDR5"), etiqueta: "Z790 Intel", specs: ["Compatible con Intel 12a/13a/14a Gen", "VRM reforzado y DDR5", "PCIe 5.0"] },

    // Almacenamiento
    { sku: "PG-SSD-1TB", nombre: "SSD NVMe M.2 1TB PCIe 4.0", categoria: "Almacenamiento", precio: 340000, stock: 18, imagen: crearImagenTarjeta("#ef4444", "#121216", "#f87171", "PG-SSD-1TB", "SSD NVME 1TB M.2", "PCIE GEN4 • HASTA 5000 MB/S"), etiqueta: "1TB NVMe", specs: ["1TB formato M.2 2280", "Lectura hasta 5.000 MB/s", "PCIe 4.0 x4"] },
    { sku: "PG-SSD-2TB", nombre: "SSD NVMe M.2 2TB PCIe 4.0", categoria: "Almacenamiento", precio: 610000, stock: 11, imagen: crearImagenTarjeta("#dc2626", "#121216", "#fca5a5", "PG-SSD-2TB", "SSD NVME 2TB M.2", "PCIE GEN4 • ALTA CAPACIDAD"), etiqueta: "2TB NVMe", specs: ["2TB para juegos pesados", "Interfaz PCIe Gen4 x4", "Alta velocidad de carga"] },
    { sku: "PG-HDD-2TB", nombre: "Disco Duro Mecánico 2TB SATA III", categoria: "Almacenamiento", precio: 255000, stock: 15, imagen: crearImagenTarjeta("#71717a", "#121216", "#e4e4e7", "PG-HDD-2TB", "DISCO DURO 2TB HDD", "SATA III • RESPALDO 2TB"), etiqueta: "2TB HDD", specs: ["2TB de almacenamiento", "Interfaz SATA 6Gb/s", "Ideal para respaldos"] },

    // Monitores
    { sku: "PG-MON-24", nombre: "Monitor Gamer 24'' FHD IPS 165Hz 1ms", categoria: "Monitores", precio: 780000, stock: 9, imagen: crearImagenTarjeta("#ef4444", "#121216", "#f87171", "PG-MON-24", "MONITOR 24\" 165HZ", "FULL HD IPS • 1MS RESPUESTA"), etiqueta: "24\" 165Hz", specs: ["24 pulgadas Full HD IPS", "165Hz y 1ms", "HDMI y DisplayPort"] },
    { sku: "PG-MON-27", nombre: "Monitor Gamer 27'' QHD IPS 180Hz", categoria: "Monitores", precio: 1190000, stock: 7, imagen: crearImagenTarjeta("#dc2626", "#121216", "#fca5a5", "PG-MON-27", "MONITOR 27\" 180HZ", "ALTA DEFINICION • IPS 180HZ"), etiqueta: "27\" 180Hz", specs: ["27 pulgadas gran nitidez", "180Hz de refresco fluido", "Soporte Adaptive-Sync"] },
    { sku: "PG-MON-34C", nombre: "Monitor Ultrawide Curvo 34'' 144Hz", categoria: "Monitores", precio: 1690000, stock: 4, imagen: crearImagenTarjeta("#b91c1c", "#121216", "#fecaca", "PG-MON-34C", "MONITOR 34\" CURVO", "ULTRAWIDE GAMING • 144HZ"), etiqueta: "34\" Curvo", specs: ["Formato panorámico 21:9", "Curvatura inmersiva y 144Hz", "Ideal para gaming y multitarea"] },

    // Periféricos
    { sku: "PG-PER-TECL", nombre: "Teclado Mecánico RGB Switch Red", categoria: "Periféricos", precio: 210000, stock: 20, imagen: crearImagenTarjeta("#ef4444", "#121216", "#f87171", "PG-PER-TECL", "TECLADO MECANICO RGB", "SWITCH RED • ANTI-GHOSTING"), etiqueta: "Switch Red", specs: ["Switches mecánicos lineales", "Iluminación RGB y USB-C", "Anti-ghosting completo"] },
    { sku: "PG-PER-TKL", nombre: "Teclado Mecánico Compacto TKL RGB", categoria: "Periféricos", precio: 195000, stock: 14, imagen: crearImagenTarjeta("#dc2626", "#121216", "#fca5a5", "PG-PER-TKL", "TECLADO TKL COMPACTO", "SIN PAD NUMERICO • RGB"), etiqueta: "TKL RGB", specs: ["Diseño compacto sin pad numérico", "Más espacio para el mouse", "Retroiluminación RGB"] },
    { sku: "PG-MOU-PRO", nombre: "Mouse Gamer Inalámbrico 26000 DPI", categoria: "Periféricos", precio: 185000, stock: 18, imagen: crearImagenTarjeta("#ef4444", "#121216", "#f87171", "PG-MOU-PRO", "MOUSE GAMER 26K DPI", "INALAMBRICO 2.4GHZ • 63G"), etiqueta: "26.000 DPI", specs: ["Sensor óptico hasta 26.000 DPI", "Conexión 2.4GHz y USB-C", "Peso ligero de 63g"] },
    { sku: "PG-AUD-71", nombre: "Audífonos Gamer Surround 7.1", categoria: "Periféricos", precio: 240000, stock: 14, imagen: crearImagenTarjeta("#dc2626", "#121216", "#fca5a5", "PG-AUD-71", "AUDIFONOS SURROUND 7.1", "MICROFONO • AUDIO ESPACIAL"), etiqueta: "Audio 7.1", specs: ["Sonido envolvente virtual 7.1", "Micrófono con cancelación de ruido", "Compatible con PC y consolas"] },

    // Juegos en descuento Xbox y PlayStation
    { sku: "PG-JUE-XBOX1", nombre: "Halo Infinite (Edición Digital Xbox)", categoria: "Juegos en Oferta", precioAnterior: 220000, precio: 119000, stock: 30, imagen: crearImagenTarjeta("#107c10", "#072607", "#86efac", "PG-JUE-XBOX1", "JUEGO XBOX EN OFERTA", "HALO INFINITE • -46% DTO", "xbox-logo"), etiqueta: "-46% DTO XBOX", specs: ["Xbox Series X|S, Xbox One y PC", "Campaña y multijugador en oferta", "Código digital verificable"] },
    { sku: "PG-JUE-XBOX2", nombre: "Forza Horizon 5 (Edición Digital Xbox)", categoria: "Juegos en Oferta", precioAnterior: 240000, precio: 139000, stock: 25, imagen: crearImagenTarjeta("#15803d", "#072607", "#4ade80", "PG-JUE-XBOX2", "FORZA HORIZON 5 XBOX", "MUNDO ABIERTO • -42% DTO", "xbox-logo"), etiqueta: "-42% DTO XBOX", specs: ["Xbox Series X|S, Xbox One y PC", "Juego de carreras con descuento", "Entrega digital"] },
    { sku: "PG-JUE-PS1", nombre: "Marvel's Spider-Man (Edición Digital PS5/PS4)", categoria: "Juegos en Oferta", precioAnterior: 210000, precio: 115000, stock: 28, imagen: crearImagenTarjeta("#003791", "#071124", "#93c5fd", "PG-JUE-PS1", "SPIDER-MAN PS5 / PS4", "EDICION DIGITAL • -45% DTO", "ps-logo"), etiqueta: "-45% DTO PLAY", specs: ["PlayStation 5 y PlayStation 4", "Acción y aventura en oferta", "Código digital para PSN"] },
    { sku: "PG-JUE-PS2", nombre: "God of War Ragnarök (Edición Digital PS5/PS4)", categoria: "Juegos en Oferta", precioAnterior: 250000, precio: 145000, stock: 22, imagen: crearImagenTarjeta("#1d4ed8", "#071124", "#60a5fa", "PG-JUE-PS2", "GOD OF WAR RAGNAROK", "PS5 & PS4 • -42% DTO", "ps-logo"), etiqueta: "-42% DTO PLAY", specs: ["PlayStation 5 y PlayStation 4", "Aventura en oferta especial", "Activación en PlayStation Store"] }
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
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${p.imagen}" alt="${p.nombre}">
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
    contenido.innerHTML = `
        <img class="modal-img" src="${prod.imagen}" alt="${prod.nombre}">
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
