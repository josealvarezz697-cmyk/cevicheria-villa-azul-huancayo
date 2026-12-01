# 🐟 Cevichería Villa Azul

Sitio web de la **Cevichería Villa Azul** — alta cocina marina peruana. Incluye carta digital, carrito, seguimiento del pedido en tiempo real, boleta en PDF y un panel de administración.

## ✨ Características

- **Carta, combos, bebidas y experiencias** con filtro por categoría.
- **Carrito de compras** y sesión de cliente.
- **Estado del pedido** con línea de tiempo y cuenta regresiva; al llegar a 0 avisa que el pedido está listo.
- **Boleta en PDF** (ticket de 80 mm) generada sin dependencias (`js/boleta.js`), ofrecida solo si el cliente lo acepta.
- **Rol administrador**: menú "Administración" con dashboard de ventas del día (resumen, ventas por hora, más vendidos y pedidos del día). Los pedidos de prueba no cuentan en el reporte y su boleta lleva marca de agua.
- Diseño responsive con Bootstrap 5, tipografías Fraunces y Figtree, y efectos 3D.

## 🗂️ Estructura

```
.
├── index.html        # Página principal
├── css/main.css      # Estilos (compilado)
├── scss/             # Fuentes SCSS (main, _variables, _mixins)
├── js/
│   ├── app.js        # Lógica: carta, carrito, sesión, pedido, dashboard
│   ├── boleta.js     # Generador de boleta PDF
│   └── logo-data.js  # Logo en base64 para la boleta
└── img/              # Imágenes de platos, bebidas y logos
```

## 🚀 Ejecutar en local

No requiere instalación: es un sitio estático.

```bash
git clone https://github.com/<tu-usuario>/cevicheria-villa-azul.git
cd cevicheria-villa-azul
# Opción 1: abrir index.html en el navegador
# Opción 2: servidor local
python3 -m http.server 8000   # luego visita http://localhost:8000
```

## 🌐 Publicar con GitHub Pages

1. En GitHub: **Settings → Pages**.
2. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. Guarda; en unos minutos el sitio quedará en `https://<tu-usuario>.github.io/cevicheria-villa-azul/`.

## 🛠️ Tecnologías

HTML5 · CSS3 / SCSS · JavaScript (vanilla) · Bootstrap 5.3 · `localStorage` para sesión y pedidos.

## 📞 Contacto

WhatsApp: +51 932 080 615
