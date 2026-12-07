const iconos = {
    gpu: `<svg viewBox="0 0 64 64" fill="none" stroke="#ef4444" stroke-width="2.5"><rect x="6" y="18" width="52" height="28" rx="4" fill="#18181b"/><circle cx="22" cy="32" r="8"/><circle cx="42" cy="32" r="8"/><path d="M14 46v4h14v-4M10 14v4M18 14v4"/></svg>`,
    pc: `<svg viewBox="0 0 64 64" fill="none" stroke="#ef4444" stroke-width="2.5"><rect x="16" y="6" width="32" height="52" rx="4" fill="#18181b"/><circle cx="32" cy="22" r="6"/><circle cx="32" cy="38" r="6"/><line x1="22" y1="50" x2="42" y2="50"/></svg>`,
    teclado: `<svg viewBox="0 0 64 64" fill="none" stroke="#ef4444" stroke-width="2.5"><rect x="4" y="20" width="56" height="24" rx="4" fill="#18181b"/><path d="M12 27h4M20 27h4M28 27h4M36 27h4M44 27h8M12 33h6M22 33h4M30 33h4M38 33h4M46 33h6M18 39h28"/></svg>`,
    gamepass: `<svg viewBox="0 0 64 64" fill="none" stroke="#ef4444" stroke-width="2.5"><rect x="10" y="14" width="44" height="36" rx="6" fill="#18181b"/><path d="M22 24l20 16M42 24L22 40"/><circle cx="32" cy="32" r="14"/></svg>`,
    ssd: `<svg viewBox="0 0 64 64" fill="none" stroke="#ef4444" stroke-width="2.5"><rect x="8" y="22" width="48" height="20" rx="3" fill="#18181b"/><rect x="16" y="27" width="12" height="10"/><rect x="32" y="27" width="12" height="10"/><path d="M56 26h4v4h-4M56 34h4v4h-4"/></svg>`,
    monitor: `<svg viewBox="0 0 64 64" fill="none" stroke="#ef4444" stroke-width="2.5"><rect x="6" y="10" width="52" height="34" rx="4" fill="#18181b"/><path d="M26 44l-4 10h20l-4-10M18 54h28"/></svg>`
};

const productos = [
    { sku: "PG-GPU-4060", nombre: "Tarjeta Gráfica RTX 4060 8GB", categoria: "Componentes PC", precio: 1450000, stock: 12, icono: "gpu" },
    { sku: "PG-PC-RYZEN5", nombre: "PC Gamer Ryzen 5 5600X + 16GB RAM + 1TB SSD", categoria: "Computadores", precio: 3200000, stock: 6, icono: "pc" },
    { sku: "PG-PER-TECL", nombre: "Teclado Mecánico RGB Switch Red", categoria: "Periféricos", precio: 210000, stock: 20, icono: "teclado" },
    { sku: "PG-MEM-XGP3M", nombre: "Membresía Xbox Game Pass Ultimate 3 Meses", categoria: "Membresías y Software", precio: 135000, stock: 50, icono: "gamepass" },
    { sku: "PG-SSD-1TB", nombre: "Unidad SSD NVMe M.2 1TB PCIe 4.0", categoria: "Componentes PC", precio: 340000, stock: 15, icono: "ssd" },
    { sku: "PG-MON-24", nombre: "Monitor Gamer 24'' Full HD 165Hz", categoria: "Periféricos", precio: 780000, stock: 9, icono: "monitor" }
];

let pedido = [];

function formatoCOP(valor) {
    return "$" + valor.toLocaleString("es-CO") + " COP";
}

function renderCatalogo() {
    const texto = document.getElementById("buscador").value.toLowerCase();
    const cat = document.getElementById("filtro-categoria").value;
    const contenedor = document.getElementById("catalogo");
    contenedor.innerHTML = "";

    const filtrados = productos.filter(p =>
        (cat === "Todas" || p.categoria === cat) &&
        (p.nombre.toLowerCase().includes(texto) || p.sku.toLowerCase().includes(texto))
    );

    filtrados.forEach(p => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
            <div>
                <div class="prod-img">${iconos[p.icono]}</div>
                <span class="cat">${p.categoria}</span>
                <h3>${p.nombre}</h3>
                <p class="sku">SKU: ${p.sku}</p>
            </div>
            <div>
                <p class="precio">${formatoCOP(p.precio)}</p>
                <p class="stock">Disponibles: ${p.stock} unidades</p>
                <button onclick="agregarPedido('${p.sku}')">Agregar al pedido</button>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

function agregarPedido(sku) {
    const prod = productos.find(p => p.sku === sku);
    if (prod) {
        pedido.push(prod);
        renderPedido();
    }
}

function renderPedido() {
    const lista = document.getElementById("lista-pedido");
    lista.innerHTML = "";
    let total = 0;

    pedido.forEach((item, idx) => {
        total += item.precio;
        const li = document.createElement("li");
        li.textContent = `${idx + 1}. [${item.sku}] ${item.nombre} — ${formatoCOP(item.precio)}`;
        lista.appendChild(li);
    });

    document.getElementById("total-pedido").textContent = formatoCOP(total);
}

document.getElementById("buscador").addEventListener("input", renderCatalogo);
document.getElementById("filtro-categoria").addEventListener("change", renderCatalogo);
document.getElementById("btn-limpiar").addEventListener("click", () => {
    pedido = [];
    renderPedido();
});

renderCatalogo();
