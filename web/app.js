const productos = [
    {
        sku: "PG-GPU-4060",
        nombre: "Tarjeta Gráfica RTX 4060 8GB GDDR6",
        categoria: "Componentes PC",
        precio: 1450000,
        stock: 12,
        imagen: "img/gpu.jpg",
        etiqueta: "Más vendida",
        specs: ["Memoria: 8GB GDDR6 128-bit", "Arquitectura NVIDIA Ada Lovelace con DLSS 3", "Salidas: 3x DisplayPort 1.4a, 1x HDMI 2.1", "Consumo recomendado: Fuente de 550W"]
    },
    {
        sku: "PG-PC-RYZEN5",
        nombre: "PC Gamer Ryzen 5 5600X + 16GB RAM + 1TB SSD",
        categoria: "Computadores",
        precio: 3200000,
        stock: 6,
        imagen: "img/pc.jpg",
        etiqueta: "Listo para jugar",
        specs: ["Procesador AMD Ryzen 5 5600X (6 núcleos, hasta 4.6 GHz)", "Memoria RAM 16GB DDR4 3200MHz Dual Channel", "Almacenamiento SSD NVMe 1TB de alta velocidad", "Gabinete vidrio templado con ventiladores ARGB"]
    },
    {
        sku: "PG-MON-24",
        nombre: "Monitor Gamer 24'' Full HD 165Hz 1ms",
        categoria: "Periféricos",
        precio: 780000,
        stock: 9,
        imagen: "img/monitor.jpg",
        etiqueta: "165Hz",
        specs: ["Panel IPS de 24 pulgadas Full HD (1920x1080)", "Tasa de refresco de 165Hz y 1ms de respuesta", "Compatible con FreeSync y G-Sync", "Entradas HDMI y DisplayPort incluidas"]
    },
    {
        sku: "PG-PER-TECL",
        nombre: "Teclado Mecánico RGB Switch Red",
        categoria: "Periféricos",
        precio: 210000,
        stock: 20,
        imagen: "img/teclado.jpg",
        etiqueta: "Switch Red",
        specs: ["Switches mecánicos lineales silenciosos", "Retroiluminación RGB con 18 modos configurables", "Cable trenzado USB-C desmontable", "Anti-ghosting completo en todas las teclas"]
    },
    {
        sku: "PG-MEM-XGP3M",
        nombre: "Membresía Xbox Game Pass Ultimate 3 Meses",
        categoria: "Membresías y Software",
        precio: 135000,
        stock: 50,
        imagen: "img/gamepass.jpg",
        etiqueta: "Entrega digital",
        specs: ["Acceso a cientos de juegos en consola Xbox y PC", "Incluye EA Play y multijugador en línea", "Código digital verificable para activación inmediata", "Compatible con Xbox Series X|S, One y Windows"]
    },
    {
        sku: "PG-SSD-1TB",
        nombre: "Unidad SSD NVMe M.2 1TB PCIe 4.0",
        categoria: "Componentes PC",
        precio: 340000,
        stock: 15,
        imagen: "img/ssd.jpg",
        etiqueta: "Alta velocidad",
        specs: ["Lectura secuencial hasta 5000 MB/s", "Formato M.2 2280 compatible con PC y portátiles", "Disipador térmico de perfil bajo", "Garantía de 12 meses"]
    },
    {
        sku: "PG-MOU-PRO",
        nombre: "Mouse Gamer Inalámbrico 26000 DPI",
        categoria: "Periféricos",
        precio: 185000,
        stock: 18,
        imagen: "img/mouse.jpg",
        etiqueta: "Ultraligero",
        specs: ["Sensor óptico de precisión hasta 26.000 DPI", "Conexión inalámbrica 2.4GHz de baja latencia y USB-C", "Peso ultraligero de 63 gramos", "Batería recargable de hasta 70 horas"]
    },
    {
        sku: "PG-AUD-71",
        nombre: "Audífonos Gamer Surround 7.1 Micrófono Cancelación",
        categoria: "Periféricos",
        precio: 240000,
        stock: 14,
        imagen: "img/audifonos.jpg",
        etiqueta: "Sonido 7.1",
        specs: ["Drivers de 50mm con sonido envolvente virtual 7.1", "Almohadillas viscoelásticas transpirables", "Micrófono desmontable con reducción de ruido", "Compatible con PC, PlayStation, Xbox y Switch"]
    }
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
        (p.nombre.toLowerCase().includes(texto) || p.sku.toLowerCase().includes(texto))
    );

    if (orden === "precio-asc") filtrados.sort((a, b) => a.precio - b.precio);
    if (orden === "precio-desc") filtrados.sort((a, b) => b.precio - a.precio);
    if (orden === "stock-desc") filtrados.sort((a, b) => b.stock - a.stock);

    filtrados.forEach(p => {
        const card = document.createElement("article");
        card.className = "card";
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
                    <p class="precio">${formatoCOP(p.precio)}</p>
                    <p class="stock">Disponibles: ${p.stock} unidades</p>
                    <div class="card-btns">
                        <button class="btn-det" onclick="verDetalle('${p.sku}')">Ver detalles</button>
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
        <p style="font-size: 1.3rem; font-weight: bold; color: #f87171;">${formatoCOP(prod.precio)}</p>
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
    if (carrito[idx].cantidad <= 0) {
        carrito.splice(idx, 1);
    }
    renderCarrito();
}

function renderCarrito() {
    const lista = document.getElementById("lista-pedido");
    lista.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    if (carrito.length === 0) {
        lista.innerHTML = `<li style="color:#a1a1aa; font-size:0.9rem;">Tu carrito está vacío. Agrega productos del catálogo.</li>`;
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
