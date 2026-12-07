const productos = [
    { sku: "PG-GPU-4060", nombre: "Tarjeta Gráfica RTX 4060 8GB", categoria: "Componentes PC", precio: 1450000, stock: 12 },
    { sku: "PG-PC-RYZEN5", nombre: "PC Gamer Ryzen 5 5600X + 16GB RAM + 1TB SSD", categoria: "Computadores", precio: 3200000, stock: 6 },
    { sku: "PG-PER-TECL", nombre: "Teclado Mecánico RGB Switch Red", categoria: "Periféricos", precio: 210000, stock: 20 },
    { sku: "PG-MEM-XGP3M", nombre: "Membresía Xbox Game Pass Ultimate 3 Meses", categoria: "Membresías y Software", precio: 135000, stock: 50 },
    { sku: "PG-SSD-1TB", nombre: "Unidad SSD NVMe M.2 1TB PCIe 4.0", categoria: "Componentes PC", precio: 340000, stock: 15 },
    { sku: "PG-MON-24", nombre: "Monitor Gamer 24'' Full HD 165Hz", categoria: "Periféricos", precio: 780000, stock: 9 }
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
