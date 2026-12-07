const productos = [
    // Membresías (Game Pass verde con logo blanco + PS Plus)
    { sku: "PG-MEM-XGP", nombre: "Xbox Game Pass Ultimate (3 Meses)", categoria: "Membresías", precio: 135000, stock: 50, imagen: "img/gamepass-ultimate.svg", etiqueta: "Logo Blanco / Verde", specs: ["Tarjeta digital Xbox Game Pass Ultimate", "Acceso a catálogo en Xbox Series X|S, Xbox One y PC", "Incluye EA Play y multijugador online"] },
    { sku: "PG-MEM-PSP", nombre: "PlayStation Plus Deluxe / Extra (3 Meses)", categoria: "Membresías", precio: 145000, stock: 45, imagen: "img/ps-plus-deluxe.svg", etiqueta: "PS5 & PS4", specs: ["Suscripción PlayStation Plus para PS5 y PS4", "Catálogo de juegos descargables y pruebas de títulos", "Juego online y guardado en la nube"] },

    // Consolas PlayStation
    { sku: "PG-CON-PS5", nombre: "Consola PlayStation 5 (Edición Disco / Slim)", categoria: "Consolas", precio: 2550000, stock: 7, imagen: "img/ps5-console.svg", etiqueta: "Nueva Gen", specs: ["SSD ultrarrápido de 1TB", "Soporte 4K hasta 120Hz y Ray Tracing", "Control inalámbrico DualSense con gatillos adaptativos"] },
    { sku: "PG-CON-PS4", nombre: "Consola PlayStation 4 Slim / Pro 1TB", categoria: "Consolas", precio: 1180000, stock: 10, imagen: "img/ps4-console.svg", etiqueta: "Clásica Popular", specs: ["Almacenamiento de 1TB", "Resolución Full HD 1080p / 4K escalado en Pro", "Incluye control DualShock 4 y cables"] },
    { sku: "PG-CON-PS3", nombre: "Consola PlayStation 3 Super Slim / Slim", categoria: "Consolas", precio: 520000, stock: 8, imagen: "img/ps3-console.svg", etiqueta: "Retro Consola", specs: ["Procesador Cell Broadband Engine", "Salida HDMI HD hasta 1080p", "Ideal para colección y títulos clásicos PS3"] },

    // Consolas Xbox
    { sku: "PG-CON-XSX", nombre: "Consola Xbox Series X 1TB 4K", categoria: "Consolas", precio: 2480000, stock: 6, imagen: "img/xbox-series-x.svg", etiqueta: "4K 120FPS", specs: ["12 teraflops de potencia gráfica", "SSD NVMe personalizado de 1TB y lector 4K UHD", "Compatible con Xbox Game Pass y retrocompatibilidad"] },
    { sku: "PG-CON-XSS", nombre: "Consola Xbox Series S 512GB / 1TB Digital", categoria: "Consolas", precio: 1420000, stock: 11, imagen: "img/xbox-series-s.svg", etiqueta: "1440P Digital", specs: ["Diseño compacto 100% digital", "Hasta 120 FPS y trazado de rayos por hardware", "Ideal para Game Pass en monitor o TV"] },
    { sku: "PG-CON-XOX", nombre: "Consola Xbox One X 1TB 4K", categoria: "Consolas", precio: 1150000, stock: 5, imagen: "img/xbox-one-x.svg", etiqueta: "True 4K", specs: ["6 teraflops con 12GB GDDR5", "Soporte 4K nativo y HDR10", "Compatible con juegos Xbox One, 360 y Xbox original"] },
    { sku: "PG-CON-XOS", nombre: "Consola Xbox One S 1TB", categoria: "Consolas", precio: 890000, stock: 9, imagen: "img/xbox-one-s.svg", etiqueta: "4K HDR", specs: ["Streaming y reproducción multimedia 4K HDR", "Almacenamiento de 1TB", "Incluye control inalámbrico Xbox"] },
    { sku: "PG-CON-XOF", nombre: "Consola Xbox One Fat Original 500GB/1TB", categoria: "Consolas", precio: 740000, stock: 7, imagen: "img/xbox-one-fat.svg", etiqueta: "Edición Original", specs: ["Modelo original Xbox One", "Salida HDMI y puerto Kinect/USB", "Amplia biblioteca de juegos disponibles"] },
    { sku: "PG-CON-360", nombre: "Consola Xbox 360 Slim / E", categoria: "Consolas", precio: 460000, stock: 12, imagen: "img/xbox-360.svg", etiqueta: "Clásica Xbox", specs: ["Salida HDMI 1080p", "Catálogo icónico de la generación Xbox 360", "Incluye control y fuente de poder"] },

    // Procesadores
    { sku: "PG-CPU-R5", nombre: "AMD Ryzen 5 5600X (AM4, 6 Núcleos)", categoria: "Procesadores", precio: 580000, stock: 16, imagen: "img/cpu-ryzen5-5600x.svg", etiqueta: "AMD AM4", specs: ["6 núcleos / 12 hilos hasta 4.6 GHz", "35MB de caché total", "Excelente relación rendimiento/precio en gaming"] },
    { sku: "PG-CPU-R7", nombre: "AMD Ryzen 7 7800X3D (AM5, 3D V-Cache)", categoria: "Procesadores", precio: 1790000, stock: 8, imagen: "img/cpu-ryzen7-7800x3d.svg", etiqueta: "Top Gaming", specs: ["8 núcleos / 16 hilos con tecnología 3D V-Cache", "Plataforma AM5 DDR5 y PCIe 5.0", "Alto rendimiento en títulos competitivos"] },
    { sku: "PG-CPU-I5", nombre: "Intel Core i5-14600KF (LGA1700, 14 Núcleos)", categoria: "Procesadores", precio: 1190000, stock: 12, imagen: "img/cpu-core-i5-14600kf.svg", etiqueta: "Intel 14a Gen", specs: ["14 núcleos (6 P-cores + 8 E-cores) / 20 hilos", "Frecuencia turbo hasta 5.3 GHz", "Multiplicador desbloqueado para overclock"] },
    { sku: "PG-CPU-I7", nombre: "Intel Core i7-14700F (LGA1700, 20 Núcleos)", categoria: "Procesadores", precio: 1580000, stock: 7, imagen: "img/cpu-core-i7-14700f.svg", etiqueta: "Alto Rendimiento", specs: ["20 núcleos / 28 hilos hasta 5.4 GHz", "Ideal para gaming exigente, streaming y edición", "Soporte DDR4 y DDR5 según motherboard"] },

    // Tarjetas Gráficas
    { sku: "PG-GPU-4060", nombre: "NVIDIA GeForce RTX 4060 8GB GDDR6", categoria: "Tarjetas Gráficas", precio: 1450000, stock: 12, imagen: "img/gpu-rtx-4060.svg", etiqueta: "NVIDIA DLSS 3", specs: ["8GB GDDR6 128-bit", "Soporte DLSS 3 y Frame Generation", "Bajo consumo recomendado de 550W"] },
    { sku: "PG-GPU-4070S", nombre: "NVIDIA GeForce RTX 4070 SUPER 12GB", categoria: "Tarjetas Gráficas", precio: 2790000, stock: 6, imagen: "img/gpu-rtx-4070-super.svg", etiqueta: "1440p / 4K", specs: ["12GB GDDR6X 192-bit", "Ray Tracing de 3a generación y DLSS 3", "Alto rendimiento en 1440p ultra"] },
    { sku: "PG-GPU-7600", nombre: "AMD Radeon RX 7600 8GB GDDR6", categoria: "Tarjetas Gráficas", precio: 1290000, stock: 10, imagen: "img/gpu-rx-7600.svg", etiqueta: "AMD RDNA 3", specs: ["8GB GDDR6 con arquitectura RDNA 3", "Soporte AMD FSR y Radeon Super Resolution", "Salidas DisplayPort 2.1 y HDMI 2.1"] },
    { sku: "PG-GPU-7800XT", nombre: "AMD Radeon RX 7800 XT 16GB GDDR6", categoria: "Tarjetas Gráficas", precio: 2290000, stock: 5, imagen: "img/gpu-rx-7800-xt.svg", etiqueta: "16GB VRAM", specs: ["16GB GDDR6 bus de 256-bit", "Excelente capacidad de memoria para texturas pesadas", "Ideal para gaming QHD de alto FPS"] },

    // Motherboards
    { sku: "PG-MB-B550", nombre: "Motherboard B550M Pro AM4 DDR4", categoria: "Motherboards", precio: 490000, stock: 14, imagen: "img/mobo-b550.svg", etiqueta: "Socket AM4", specs: ["Compatible con Ryzen serie 5000", "Ranura PCIe 4.0 x16 y M.2 NVMe", "4 slots DDR4 hasta 128GB"] },
    { sku: "PG-MB-B650", nombre: "Motherboard B650 WiFi AM5 DDR5", categoria: "Motherboards", precio: 840000, stock: 9, imagen: "img/mobo-b650.svg", etiqueta: "Socket AM5", specs: ["Compatible con Ryzen serie 7000/8000/9000", "Memoria DDR5 y Wi-Fi 6 integrado", "Múltiples puertos M.2 y USB de alta velocidad"] },
    { sku: "PG-MB-Z790", nombre: "Motherboard Z790 LGA1700 DDR5", categoria: "Motherboards", precio: 1090000, stock: 6, imagen: "img/mobo-z790.svg", etiqueta: "LGA1700", specs: ["Compatible con Intel 12a, 13a y 14a generación", "VRM reforzado y soporte DDR5", "Conectividad PCIe 5.0 y audio HD"] },

    // Almacenamiento
    { sku: "PG-SSD-1TB", nombre: "SSD NVMe M.2 1TB PCIe 4.0", categoria: "Almacenamiento", precio: 340000, stock: 18, imagen: "img/ssd-nvme-1tb.svg", etiqueta: "5000 MB/s", specs: ["Capacidad 1TB formato M.2 2280", "Lectura secuencial hasta 5.000 MB/s", "Arranque rápido de sistema y juegos"] },
    { sku: "PG-SSD-2TB", nombre: "SSD NVMe M.2 2TB PCIe 4.0", categoria: "Almacenamiento", precio: 610000, stock: 11, imagen: "img/ssd-nvme-2tb.svg", etiqueta: "2TB Alta Vel.", specs: ["Capacidad 2TB para bibliotecas grandes", "Interfaz PCIe Gen4 x4 NVMe", "Alta durabilidad TBW"] },
    { sku: "PG-HDD-2TB", nombre: "Disco Duro Mecánico 2TB SATA III", categoria: "Almacenamiento", precio: 255000, stock: 15, imagen: "img/hdd-2tb.svg", etiqueta: "Respaldo 2TB", specs: ["2TB de almacenamiento económico", "Interfaz SATA 6Gb/s de 3.5 pulgadas", "Ideal para respaldos, videos y archivos"] },

    // Monitores
    { sku: "PG-MON-24", nombre: "Monitor Gamer 24'' FHD IPS 165Hz 1ms", categoria: "Monitores", precio: 780000, stock: 9, imagen: "img/mon-24-165hz.svg", etiqueta: "165Hz", specs: ["24 pulgadas Full HD (1920x1080) panel IPS", "165Hz y 1ms MPRT", "HDMI y DisplayPort"] },
    { sku: "PG-MON-27", nombre: "Monitor Gamer 27'' QHD IPS 180Hz", categoria: "Monitores", precio: 1190000, stock: 7, imagen: "img/mon-27-180hz.svg", etiqueta: "180Hz", specs: ["27 pulgadas alta definición y gran nitidez", "180Hz de refresco fluido", "Soporte Adaptive-Sync y HDR"] },
    { sku: "PG-MON-34C", nombre: "Monitor Ultrawide Curvo 34'' 144Hz", categoria: "Monitores", precio: 1690000, stock: 4, imagen: "img/mon-34-curvo.svg", etiqueta: "Curvo 34\"", specs: ["Formato panorámico ultrawide 21:9", "Curvatura inmersiva y 144Hz", "Ideal para simuladores, edición y multitarea"] },

    // Periféricos
    { sku: "PG-PER-TECL", nombre: "Teclado Mecánico RGB Switch Red", categoria: "Periféricos", precio: 210000, stock: 20, imagen: "img/per-teclado-red.svg", etiqueta: "Switch Red", specs: ["Switches mecánicos lineales", "Iluminación RGB y cable USB-C", "Anti-ghosting completo"] },
    { sku: "PG-PER-TKL", nombre: "Teclado Mecánico Compacto TKL RGB", categoria: "Periféricos", precio: 195000, stock: 14, imagen: "img/per-teclado-tkl.svg", etiqueta: "Formato TKL", specs: ["Diseño compacto sin pad numérico", "Más espacio para el movimiento del mouse", "Keycaps resistentes y RGB"] },
    { sku: "PG-MOU-PRO", nombre: "Mouse Gamer Inalámbrico 26000 DPI", categoria: "Periféricos", precio: 185000, stock: 18, imagen: "img/per-mouse-pro.svg", etiqueta: "26.000 DPI", specs: ["Sensor óptico de alta precisión", "Conexión inalámbrica 2.4GHz y USB-C", "Diseño ligero de 63g"] },
    { sku: "PG-AUD-71", nombre: "Audífonos Gamer Surround 7.1", categoria: "Periféricos", precio: 240000, stock: 14, imagen: "img/per-audifonos-71.svg", etiqueta: "Audio 7.1", specs: ["Sonido envolvente virtual 7.1", "Micrófono con cancelación de ruido", "Compatible con PC y consolas"] },

    // Juegos en descuento Xbox y PlayStation
    { sku: "PG-JUE-XBOX1", nombre: "Halo Infinite (Edición Digital Xbox)", categoria: "Juegos en Oferta", precioAnterior: 220000, precio: 119000, stock: 30, imagen: "img/juego-xbox-halo.svg", etiqueta: "-46% DTO XBOX", specs: ["Plataforma: Xbox Series X|S, Xbox One y PC", "Campaña y multijugador en oferta", "Código digital verificable"] },
    { sku: "PG-JUE-XBOX2", nombre: "Forza Horizon 5 (Edición Digital Xbox)", categoria: "Juegos en Oferta", precioAnterior: 240000, precio: 139000, stock: 25, imagen: "img/juego-xbox-forza.svg", etiqueta: "-42% DTO XBOX", specs: ["Plataforma: Xbox Series X|S, Xbox One y PC", "Mundo abierto de carreras con descuento", "Entrega digital inmediata"] },
    { sku: "PG-JUE-PS1", nombre: "Marvel's Spider-Man (Edición Digital PS5/PS4)", categoria: "Juegos en Oferta", precioAnterior: 210000, precio: 115000, stock: 28, imagen: "img/juego-ps-spider.svg", etiqueta: "-45% DTO PLAY", specs: ["Plataforma: PlayStation 5 y PlayStation 4", "Acción y aventura en oferta especial", "Código digital para cuenta PSN"] },
    { sku: "PG-JUE-PS2", nombre: "God of War Ragnarök (Edición Digital PS5/PS4)", categoria: "Juegos en Oferta", precioAnterior: 250000, precio: 145000, stock: 22, imagen: "img/juego-ps-gow.svg", etiqueta: "-42% DTO PLAY", specs: ["Plataforma: PlayStation 5 y PlayStation 4", "Aventura narrativa con descuento", "Activación en PlayStation Store"] }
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
