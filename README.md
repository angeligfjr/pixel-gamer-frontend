# Pixel Gamer & Tech - Frontend

Interfaz web de catálogo y consulta de inventario/pedidos para **Pixel Gamer & Tech**, servida mediante **Nginx** en contenedor Docker.

## Estructura
- `web/index.html`: Estructura de la tienda y filtros de categoría/búsqueda.
- `web/styles.css`: Estilos visuales de la interfaz.
- `web/app.js`: Lógica de filtrado de productos (PCs, componentes, periféricos, membresías) y cálculo de pedido.
- `Dockerfile`: Imagen basada en `nginx:alpine` que publica los archivos estáticos en el puerto `80`.
