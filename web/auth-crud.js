(function() {
  var STORAGE_KEY = "pg_sesion_usuario";
  var DEFAULT_IMG = "img/ban2.jpg";
  var usuarioActual = null;
  var imagenSubidaUrl = "";
  var ultimosProductosDB = [];

  try {
    usuarioActual = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch (e) {
    usuarioActual = null;
  }

  function esAdmin() {
    return !!(usuarioActual && String(usuarioActual.rol || "").toLowerCase() === "admin");
  }

  function authHeaders(extra) {
    var h = Object.assign({ "Content-Type": "application/json" }, extra || {});
    if (usuarioActual && usuarioActual.correo) {
      h["x-user-email"] = usuarioActual.correo;
      h["x-user-role"] = usuarioActual.rol || "cliente";
    }
    return h;
  }

  function guardarSesion(u) {
    usuarioActual = u;
    try {
      if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    renderizarInterfaz();
  }

  function resolverImagenProducto(p) {
    var raw = (p && p.imagen) ? String(p.imagen).trim() : "";
    if (raw) {
      if (raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("/") || raw.startsWith("img/")) {
        return raw;
      }
      return "img/" + raw;
    }
    var n = ((p && p.nombre) || "").toLowerCase();
    var s = ((p && p.sku) || "").toLowerCase();
    if (n.indexOf("4060") !== -1 || s.indexOf("4060") !== -1 || n.indexOf("grafica") !== -1) return "img/rtx-4060.jpg";
    if (n.indexOf("pc") !== -1 || n.indexOf("ryzen") !== -1 || s.indexOf("ryzen") !== -1) return "img/pc.jpg";
    if (n.indexOf("teclado") !== -1 || s.indexOf("tecl") !== -1) return "img/teclado.jpg";
    if (n.indexOf("pass") !== -1 || n.indexOf("membresia") !== -1 || s.indexOf("xgp") !== -1) return "img/xgp.jpg";
    if (n.indexOf("ps5") !== -1 || n.indexOf("playstation") !== -1) return "img/ps5.jpg";
    if (n.indexOf("xbox") !== -1) return "img/xbox-series.jpg";
    return DEFAULT_IMG;
  }

  function crearEstilos() {
    if (document.getElementById("pg-auth-crud-styles")) return;
    var st = document.createElement("style");
    st.id = "pg-auth-crud-styles";
    st.textContent =
      "#pg-account-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#0d131a;border:1px solid #1f3347;border-radius:10px;padding:10px 14px;margin:14px auto;max-width:1200px;color:#e6edf3;font-family:inherit;}" +
      "#pg-account-bar button,.pg-panel button{background:#107c10;color:#fff;border:none;border-radius:6px;padding:7px 12px;cursor:pointer;font-weight:600;}" +
      "#pg-account-bar button.sec,.pg-panel button.sec{background:#1b3a57;}" +
      ".pg-panel button.del{background:#8b1e24;}" +
      ".pg-panel{display:none;background:#0d131a;border:1px solid #1f3347;border-radius:10px;padding:16px;margin:12px auto;max-width:1200px;color:#e6edf3;}" +
      ".pg-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;}" +
      ".pg-box{background:#121b24;border:1px solid #22384d;border-radius:8px;padding:12px;}" +
      ".pg-box input,.pg-box select{width:100%;box-sizing:border-box;margin:6px 0;padding:8px;border-radius:6px;border:1px solid #2d4963;background:#0a0f14;color:#fff;}" +
      ".pg-msg{margin-top:8px;font-size:0.92rem;color:#4ade80;}" +
      ".pg-err{color:#f87171;}" +
      "table.pg-crud-table{width:100%;border-collapse:collapse;margin-top:10px;font-size:0.92rem;}" +
      "table.pg-crud-table th,table.pg-crud-table td{border-bottom:1px solid #22384d;padding:8px 6px;text-align:left;}" +
      ".pg-thumb{width:44px;height:44px;object-fit:cover;border-radius:6px;border:1px solid #2d4963;}" +
      ".pg-db-card img{width:100%;height:175px;object-fit:cover;border-radius:8px;background:#090d12;display:block;margin-bottom:8px;}";
    document.head.appendChild(st);
  }

  function encontrarContenedorCatalogo() {
    var existingCard = document.querySelector(".card");
    if (existingCard && existingCard.parentElement) {
      return existingCard.parentElement;
    }
    var ids = ["catalogo-grid", "productos-grid", "grid-productos", "catalogo", "productos"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) return el;
    }
    var sec = document.getElementById("catalogo-seccion");
    if (sec) {
      var divs = sec.querySelectorAll("div");
      for (var j = 0; j < divs.length; j++) {
        if (divs[j].children.length >= 2) return divs[j];
      }
      return sec;
    }
    return null;
  }

  function filtrarTarjetasDB() {
    var buscador = document.getElementById("buscador");
    var q = buscador ? String(buscador.value || "").trim().toLowerCase() : "";
    var cards = document.querySelectorAll(".pg-db-card");
    cards.forEach(function(card) {
      var texto = (card.getAttribute("data-search") || "").toLowerCase();
      card.style.display = (!q || texto.indexOf(q) !== -1) ? "" : "none";
    });
  }

  function pintarEnTienda(rows) {
    ultimosProductosDB = Array.isArray(rows) ? rows : [];
    document.querySelectorAll(".pg-db-card").forEach(function(n) { n.remove(); });

    var cont = encontrarContenedorCatalogo();
    if (!cont) return;

    ultimosProductosDB.forEach(function(p) {
      if (p.disponible === false) return;
      var card = document.createElement("article");
      card.className = "card pg-db-card";
      card.setAttribute("data-search", ((p.nombre || "") + " " + (p.sku || "") + " " + (p.categoria_nombre || "")).toLowerCase());

      var imgSrc = resolverImagenProducto(p);
      var precioNum = Number(p.precio || 0);
      var stockNum = Number(p.stock || 0);
      var precioFmt = "$" + precioNum.toLocaleString("es-CO") + " COP";
      var nombreEsc = String(p.nombre || "Producto").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      var skuEsc = String(p.sku || ("PG-" + p.id)).replace(/</g, "&lt;").replace(/>/g, "&gt;");
      var catEsc = String(p.categoria_nombre || "Catálogo DB").replace(/</g, "&lt;").replace(/>/g, "&gt;");

      card.innerHTML =
        "<div class='card-img-wrap'><img src='" + imgSrc + "' alt='" + nombreEsc + "' onerror=\"this.src='" + DEFAULT_IMG + "'\"></div>" +
        "<div class='card-body'>" +
          "<span class='badge' style='display:inline-block;background:#107c10;color:#fff;padding:2px 8px;border-radius:5px;font-size:0.75rem;margin-bottom:6px;'>" + catEsc + " · SKU: " + skuEsc + "</span>" +
          "<h3 style='margin:4px 0;color:#fff;'>" + nombreEsc + "</h3>" +
          "<p style='margin:4px 0;color:#9fb3c8;font-size:0.88rem;'>Stock disponible: " + stockNum + " unidades</p>" +
          "<div style='font-weight:700;color:#4ade80;font-size:1.05rem;margin-top:6px;'>" + precioFmt + "</div>" +
          "<div class='card-btns' style='display:flex;gap:8px;margin-top:10px;'>" +
            "<button type='button' class='pg-btn-det' data-nombre='" + encodeURIComponent(p.nombre || "Producto") + "' data-sku='" + encodeURIComponent(skuEsc) + "' data-cat='" + encodeURIComponent(catEsc) + "' data-precio='" + precioNum + "' data-stock='" + stockNum + "' style='flex:1;background:#1f2937;color:#fff;border:1px solid #374151;padding:7px 10px;border-radius:6px;cursor:pointer;'>Detalles</button>" +
            "<button type='button' class='pg-btn-add' data-nombre='" + encodeURIComponent(p.nombre || "Producto") + "' data-sku='" + encodeURIComponent(skuEsc) + "' data-precio='" + precioNum + "' data-img='" + encodeURIComponent(imgSrc) + "' style='flex:1;background:#dc2626;color:#fff;border:none;padding:7px 10px;border-radius:6px;cursor:pointer;font-weight:600;'>Agregar</button>" +
          "</div>" +
        "</div>";

      cont.insertBefore(card, cont.firstChild);
    });

    filtrarTarjetasDB();
  }

  function cargarProductosDB() {
    var tbody = document.getElementById("pg-crud-tbody");
    fetch("/api/productos")
      .then(function(r) { return r.json(); })
      .then(function(rows) {
        if (!Array.isArray(rows)) return;
        pintarEnTienda(rows);
        if (!tbody || !esAdmin()) return;
        tbody.innerHTML = "";
        rows.forEach(function(p) {
          var tr = document.createElement("tr");
          var thumbSrc = resolverImagenProducto(p);
          var thumb = "<img class='pg-thumb' src='" + thumbSrc + "' alt='' onerror=\"this.src='" + DEFAULT_IMG + "'\">";
          tr.innerHTML =
            "<td>" + p.id + "</td>" +
            "<td>" + thumb + "</td>" +
            "<td>" + (p.sku || "") + "</td>" +
            "<td>" + p.nombre + "</td>" +
            "<td>$" + Number(p.precio).toLocaleString("es-CO") + "</td>" +
            "<td>" + p.stock + "</td>" +
            "<td>" +
              "<button type='button' class='sec' data-edit='" + p.id + "' data-nombre='" + encodeURIComponent(p.nombre) + "' data-precio='" + p.precio + "' data-stock='" + p.stock + "' data-imagen='" + encodeURIComponent(p.imagen || "") + "'>Editar</button> " +
              "<button type='button' class='del' data-del='" + p.id + "'>Borrar</button>" +
            "</td>";
          tbody.appendChild(tr);
        });
      })
      .catch(function() {});
  }

  function renderizarInterfaz() {
    crearEstilos();
    var bar = document.getElementById("pg-account-bar");
    var authPanel = document.getElementById("pg-auth-panel");
    var crudPanel = document.getElementById("pg-crud-panel");

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "pg-account-bar";
      document.body.insertBefore(bar, document.body.firstChild);
    }
    if (!authPanel) {
      authPanel = document.createElement("div");
      authPanel.id = "pg-auth-panel";
      authPanel.className = "pg-panel";
      bar.insertAdjacentElement("afterend", authPanel);
    }
    if (!crudPanel) {
      crudPanel = document.createElement("div");
      crudPanel.id = "pg-crud-panel";
      crudPanel.className = "pg-panel";
      authPanel.insertAdjacentElement("afterend", crudPanel);
    }

    if (usuarioActual) {
      authPanel.style.display = "none";
      var rolLabel = esAdmin() ? "ADMINISTRADOR" : "CLIENTE";
      var adminBtn = esAdmin() ? "<button type='button' id='pg-btn-open-crud'>CRUD Productos</button> " : "";
      bar.innerHTML =
        "<div>Sesión iniciada: <strong>" + usuarioActual.nombre_completo + "</strong> (" + usuarioActual.correo + ") · Rol: <strong>" + rolLabel + "</strong></div>" +
        "<div>" +
          adminBtn +
          "<button type='button' class='sec' id='pg-btn-logout'>Cerrar sesión</button>" +
        "</div>";
      if (!esAdmin()) {
        crudPanel.style.display = "none";
        crudPanel.innerHTML = "";
      }
    } else {
      crudPanel.style.display = "none";
      crudPanel.innerHTML = "";
      bar.innerHTML =
        "<div><strong>Pixel Gamer &amp; Tech</strong> — Acceso de usuario</div>" +
        "<div><button type='button' id='pg-btn-open-auth'>Iniciar sesión / Registrarse</button></div>";
    }

    authPanel.innerHTML =
      "<div class='pg-grid-2'>" +
        "<div class='pg-box'>" +
          "<h3>Iniciar sesión</h3>" +
          "<input id='pg-login-correo' type='email' placeholder='Correo electrónico'>" +
          "<input id='pg-login-pass' type='password' placeholder='Contraseña'>" +
          "<button type='button' id='pg-btn-login'>Entrar</button>" +
          "<div id='pg-auth-msg' class='pg-msg'></div>" +
        "</div>" +
        "<div class='pg-box'>" +
          "<h3>Registrarse como cliente (guarda en PostgreSQL)</h3>" +
          "<input id='pg-reg-nombre' type='text' placeholder='Nombre completo'>" +
          "<input id='pg-reg-correo' type='email' placeholder='Correo electrónico'>" +
          "<input id='pg-reg-ciudad' type='text' placeholder='Ciudad (ej. Pamplona)'>" +
          "<input id='pg-reg-pass' type='password' placeholder='Contraseña'>" +
          "<button type='button' id='pg-btn-register'>Crear cuenta</button>" +
        "</div>" +
      "</div>";

    if (esAdmin()) {
      crudPanel.innerHTML =
        "<div class='pg-box'>" +
          "<h3>CRUD de Productos — Solo Administrador</h3>" +
          "<input id='pg-prod-id' type='hidden'>" +
          "<div class='pg-grid-2'>" +
            "<input id='pg-prod-nombre' type='text' placeholder='Nombre del producto o juego'>" +
            "<input id='pg-prod-precio' type='number' placeholder='Precio COP (ej. 180000)'>" +
            "<input id='pg-prod-stock' type='number' placeholder='Stock (ej. 10)'>" +
            "<input id='pg-prod-sku' type='text' placeholder='SKU (opcional)'>" +
          "</div>" +
          "<div class='pg-grid-2' style='margin-top:6px;'>" +
            "<div><label style='font-size:0.85rem;'>Foto o carátula (archivo):</label><input id='pg-prod-file' type='file' accept='image/*'></div>" +
            "<div><label style='font-size:0.85rem;'>O URL / ruta de imagen:</label><input id='pg-prod-img-url' type='text' placeholder='Ej. " + DEFAULT_IMG + " o /api/uploads/...'></div>" +
          "</div>" +
          "<div id='pg-img-preview-wrap' style='margin-top:8px;'></div>" +
          "<div style='margin-top:10px;'>" +
            "<button type='button' id='pg-btn-save-prod'>Guardar en tienda</button> " +
            "<button type='button' class='sec' id='pg-btn-clear-prod'>Limpiar</button>" +
          "</div>" +
          "<div id='pg-crud-msg' class='pg-msg'></div>" +
          "<table class='pg-crud-table'>" +
            "<thead><tr><th>ID</th><th>Carátula</th><th>SKU</th><th>Nombre</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead>" +
            "<tbody id='pg-crud-tbody'></tbody>" +
          "</table>" +
        "</div>";
    }

    cargarProductosDB();
  }

  document.addEventListener("input", function(ev) {
    if (ev.target && ev.target.id === "buscador") {
      filtrarTarjetasDB();
    }
  });

  document.addEventListener("change", function(ev) {
    var t = ev.target;
    if (t && t.id === "pg-prod-file" && t.files && t.files[0]) {
      if (!esAdmin()) return;
      var file = t.files[0];
      var reader = new FileReader();
      reader.onload = function() {
        var cMsg = document.getElementById("pg-crud-msg");
        fetch("/api/upload", {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ dataUrl: reader.result, filename: file.name })
        })
          .then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
          .then(function(res) {
            if (res.ok && res.d.url) {
              imagenSubidaUrl = res.d.url;
              document.getElementById("pg-prod-img-url").value = res.d.url;
              var prev = document.getElementById("pg-img-preview-wrap");
              if (prev) prev.innerHTML = "<img class='pg-thumb' src='" + res.d.url + "' alt='Vista previa'>";
              if (cMsg) {
                cMsg.className = "pg-msg";
                cMsg.textContent = "Carátula cargada.";
              }
            } else if (cMsg) {
              cMsg.className = "pg-msg pg-err";
              cMsg.textContent = (res.d && res.d.error) || "No se pudo subir la imagen.";
            }
          });
      };
      reader.readAsDataURL(file);
    }
  });

  document.addEventListener("click", function(ev) {
    var t = ev.target;
    if (!t) return;

    if (t.classList && t.classList.contains("pg-btn-det")) {
      var dn = decodeURIComponent(t.getAttribute("data-nombre") || "");
      var ds = decodeURIComponent(t.getAttribute("data-sku") || "");
      var dc = decodeURIComponent(t.getAttribute("data-cat") || "");
      var dp = Number(t.getAttribute("data-precio") || 0).toLocaleString("es-CO");
      var dst = t.getAttribute("data-stock") || "0";
      alert("Producto: " + dn + "\\nSKU: " + ds + "\\nCategoría: " + dc + "\\nPrecio: $" + dp + " COP\\nStock: " + dst + " unidades");
    }

    if (t.classList && t.classList.contains("pg-btn-add")) {
      var an = decodeURIComponent(t.getAttribute("data-nombre") || "");
      var as = decodeURIComponent(t.getAttribute("data-sku") || "");
      var ap = Number(t.getAttribute("data-precio") || 0);
      var ai = decodeURIComponent(t.getAttribute("data-img") || "");
      if (typeof window.agregarAlCarrito === "function") {
        window.agregarAlCarrito(as);
      } else {
        try {
          var cKey = "pg_carrito";
          var cart = JSON.parse(localStorage.getItem(cKey) || "[]");
          var found = cart.find(function(x) { return x.sku === as; });
          if (found) found.cantidad = (found.cantidad || 1) + 1;
          else cart.push({ sku: as, nombre: an, precio: ap, imagen: ai, cantidad: 1 });
          localStorage.setItem(cKey, JSON.stringify(cart));
          alert("Agregado al carrito: " + an);
        } catch (e) {
          alert("Agregado: " + an);
        }
      }
    }

    if (t.id === "pg-btn-open-auth") {
      var ap = document.getElementById("pg-auth-panel");
      if (ap) ap.style.display = (ap.style.display === "block") ? "none" : "block";
    }

    if (t.id === "pg-btn-open-crud") {
      if (!esAdmin()) return;
      var cp = document.getElementById("pg-crud-panel");
      if (cp) cp.style.display = (cp.style.display === "block") ? "none" : "block";
      cargarProductosDB();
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
          msg.textContent = "Cliente registrado en PostgreSQL: " + res.d.usuario.correo;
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
      if (!esAdmin()) return;
      var pid = document.getElementById("pg-prod-id").value;
      var pNombre = document.getElementById("pg-prod-nombre").value.trim();
      var pPrecio = document.getElementById("pg-prod-precio").value;
      var pStock = document.getElementById("pg-prod-stock").value;
      var pSku = document.getElementById("pg-prod-sku").value.trim();
      var pImg = document.getElementById("pg-prod-img-url").value.trim() || imagenSubidaUrl;
      var cMsg = document.getElementById("pg-crud-msg");

      var url = pid ? ("/api/productos/" + pid) : "/api/productos";
      var method = pid ? "PUT" : "POST";

      fetch(url, {
        method: method,
        headers: authHeaders(),
        body: JSON.stringify({ nombre: pNombre, precio: pPrecio, stock: pStock, sku: pSku, imagen: pImg })
      })
        .then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
        .then(function(res) {
          if (!res.ok) {
            cMsg.className = "pg-msg pg-err";
            cMsg.textContent = res.d.error || "Error guardando producto.";
            return;
          }
          cMsg.className = "pg-msg";
          cMsg.textContent = pid ? "Producto actualizado en la tienda y PostgreSQL." : "Producto publicado en la tienda y PostgreSQL.";
          imagenSubidaUrl = "";
          document.getElementById("pg-prod-id").value = "";
          document.getElementById("pg-prod-nombre").value = "";
          document.getElementById("pg-prod-precio").value = "";
          document.getElementById("pg-prod-stock").value = "";
          document.getElementById("pg-prod-sku").value = "";
          document.getElementById("pg-prod-img-url").value = "";
          if (document.getElementById("pg-prod-file")) document.getElementById("pg-prod-file").value = "";
          if (document.getElementById("pg-img-preview-wrap")) document.getElementById("pg-img-preview-wrap").innerHTML = "";
          cargarProductosDB();
        });
    }

    if (t.id === "pg-btn-clear-prod") {
      if (!esAdmin()) return;
      imagenSubidaUrl = "";
      document.getElementById("pg-prod-id").value = "";
      document.getElementById("pg-prod-nombre").value = "";
      document.getElementById("pg-prod-precio").value = "";
      document.getElementById("pg-prod-stock").value = "";
      document.getElementById("pg-prod-sku").value = "";
      document.getElementById("pg-prod-img-url").value = "";
      if (document.getElementById("pg-prod-file")) document.getElementById("pg-prod-file").value = "";
      if (document.getElementById("pg-img-preview-wrap")) document.getElementById("pg-img-preview-wrap").innerHTML = "";
    }

    if (t.getAttribute && t.getAttribute("data-edit")) {
      if (!esAdmin()) return;
      var imgEdit = decodeURIComponent(t.getAttribute("data-imagen") || "");
      document.getElementById("pg-prod-id").value = t.getAttribute("data-edit");
      document.getElementById("pg-prod-nombre").value = decodeURIComponent(t.getAttribute("data-nombre") || "");
      document.getElementById("pg-prod-precio").value = t.getAttribute("data-precio") || "";
      document.getElementById("pg-prod-stock").value = t.getAttribute("data-stock") || "";
      document.getElementById("pg-prod-img-url").value = imgEdit;
      if (imgEdit && document.getElementById("pg-img-preview-wrap")) {
        document.getElementById("pg-img-preview-wrap").innerHTML = "<img class='pg-thumb' src='" + imgEdit + "' alt='Vista previa'>";
      }
    }

    if (t.getAttribute && t.getAttribute("data-del")) {
      if (!esAdmin()) return;
      var delId = t.getAttribute("data-del");
      fetch("/api/productos/" + delId, { method: "DELETE", headers: authHeaders() })
        .then(function() { cargarProductosDB(); });
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      renderizarInterfaz();
      setTimeout(function() { pintarEnTienda(ultimosProductosDB); }, 400);
    });
  } else {
    renderizarInterfaz();
    setTimeout(function() { pintarEnTienda(ultimosProductosDB); }, 400);
  }
})();
