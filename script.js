// Simulación de la base de datos de productos (debes reemplazar 'imagenX.jpg' con tus rutas)
const PRODUCTOS = [
    { id: 1, nombre: "Muñeco de Nieve", categoria: "Felpa", precio: 320.00, imagen: "img/IMG-20251023-WA0014.jpg" },
    { id: 2, nombre: "Oso Navideño con arbol", categoria: "Felpa", precio: 750.00, imagen: "img/IMG-20251023-WA0015.jpg" },
    { id: 3, nombre: "Picaporte muñeco de nieve", categoria: "Felpa", precio: 80.00, imagen: "img/IMG-20251023-WA0049.jpg" },
    { id: 4, nombre: "Picaporte Resorte Verde", categoria: "Felpa", precio: 250.00, imagen: "img/IMG-20251023-WA0050.jpg" },
    { id: 5, nombre: "Picaporte Resorte Dorado", categoria: "Felpa", precio: 250.00, imagen: "img/IMG-20251023-WA0052.jpg" },
    { id: 6, nombre: "Picaporte muñeco de nieve dorado", categoria: "Felpa", precio: 120.00, imagen: "img/IMG-20251023-WA0051.jpg" },
    { id: 7, nombre: "Adorno Santa Sentado", categoria: "Felpa", precio: 100.00, imagen: "img/IMG-20251023-WA0053.jpg" },
    { id: 8, nombre: "Adorno Muñeco Sentado", categoria: "Felpa", precio: 100.00, imagen: "img/IMG-20251023-WA0054.jpg" },
    { id: 9, nombre: "Adorno Muñeco Dorado", categoria: "Felpa", precio: 200.00, imagen: "img/IMG-20251023-WA0055.jpg" },
    { id: 10, nombre: "Adorno Santa Dorado", categoria: "Felpa", precio: 200.00, imagen: "img/IMG-20251023-WA0056.jpg" },
    { id: 11, nombre: "Muñeco de Nieve Dorado", categoria: "Felpa", precio: 250.00, imagen: "img/IMG-20251024-WA0002.jpg" },
    { id: 12, nombre: "Pie de Arbol Dorado", categoria: "Felpa", precio: 1000.00, imagen: "img/IMG-20251024-WA0003.jpg" },
    { id: 13, nombre: "Farol de Santa", categoria: "Lamparas", precio: 320.00, imagen: "img/foto3.jpg" },
    { id: 14, nombre: "Estrella Brillante", categoria: "Lamparas", precio: 190.00, imagen: "img/foto4.jpg" },
    { id: 15, nombre: "Esferas Clásicas (x6)", categoria: "Esferas", precio: 95.00, imagen: "img/foto5.jpg" },
    { id: 16, nombre: "Esferas de Cristal", categoria: "Esferas", precio: 120.00, imagen: "imagen6.jpg" },
    { id: 17, nombre: "Corona de Adviento", categoria: "Decorativos", precio: 250.00, imagen: "imagen7.jpg" },
    { id: 18, nombre: "Guirnalda Luminosa", categoria: "Decorativos", precio: 180.00, imagen: "imagen8.jpg" },
    // Agrega más productos aquí
];

const contenedorProductos = document.getElementById('catalogo-productos');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarritoSpan = document.getElementById('total-carrito');
const finalizarBtn = document.getElementById('finalizar-pedido-btn');
const menuItems = document.querySelectorAll('.menu-item');

let carrito = [];
const NUMERO_WHATSAPP = "7298233572"; // Tu número de WhatsApp

// Función para renderizar los productos en el catálogo
function renderizarProductos(categoriaSeleccionada = "Felpa") {
    contenedorProductos.innerHTML = '';
    const productosFiltrados = PRODUCTOS.filter(p => p.categoria === categoriaSeleccionada);

    productosFiltrados.forEach(producto => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio.toFixed(2)}</p>
            <button onclick="agregarAlCarrito(${producto.id})">Añadir al Carrito</button>
        `;
        contenedorProductos.appendChild(card);
    });
}

// Función para manejar la selección del menú
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const categoria = e.target.getAttribute('data-categoria');
        renderizarProductos(categoria);
        // Opcional: Resaltar el elemento de menú activo
        menuItems.forEach(i => i.style.backgroundColor = 'transparent');
        e.target.style.backgroundColor = '#e74c3c';
    });
});

// Función para agregar un producto al carrito
function agregarAlCarrito(productoId) {
    const producto = PRODUCTOS.find(p => p.id === productoId);
    const itemExistente = carrito.find(item => item.id === productoId);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    actualizarCarrito();
}

// Función para eliminar un producto o disminuir su cantidad
function modificarCantidad(productoId, accion) {
    const itemIndex = carrito.findIndex(item => item.id === productoId);

    if (itemIndex > -1) {
        if (accion === 'aumentar') {
            carrito[itemIndex].cantidad++;
        } else if (accion === 'disminuir') {
            carrito[itemIndex].cantidad--;
            if (carrito[itemIndex].cantidad <= 0) {
                carrito.splice(itemIndex, 1); // Eliminar si la cantidad es 0
            }
        }
        actualizarCarrito();
    }
}

// Función para actualizar la interfaz del carrito
function actualizarCarrito() {
    listaCarrito.innerHTML = '';
    let total = 0;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<li>El carrito está vacío.</li>';
        finalizarBtn.disabled = true;
    } else {
        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            const li = document.createElement('li');
            li.innerHTML = `
                ${item.nombre} x${item.cantidad} ($${subtotal.toFixed(2)})
                <div>
                    <button onclick="modificarCantidad(${item.id}, 'aumentar')">+</button>
                    <button onclick="modificarCantidad(${item.id}, 'disminuir')">-</button>
                </div>
            `;
            listaCarrito.appendChild(li);
        });
        finalizarBtn.disabled = false;
    }

    totalCarritoSpan.textContent = total.toFixed(2);
}

// Función para generar el mensaje de WhatsApp y redirigir
finalizarBtn.addEventListener('click', () => {
    if (carrito.length === 0) return;

    let mensaje = "¡Hola! Quisiera hacer el siguiente pedido:\n\n";
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        // Se usa encodeURIComponent para manejar espacios y caracteres especiales en la URL
        mensaje += `- ${item.nombre} x${item.cantidad} = $${subtotal.toFixed(2)}\n`;
    });

    mensaje += `\nTotal a pagar: $${total.toFixed(2)}\n\n`;
    mensaje += "¡Gracias!";

    const urlWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    
    // Abre WhatsApp en una nueva pestaña
    window.open(urlWhatsApp, '_blank');
});

// Inicialización de la página al cargar
document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos("Felpa"); // Muestra la primera categoría por defecto
    // Resaltar el primer elemento del menú
    if (menuItems.length > 0) {
        menuItems[0].style.backgroundColor = '#e74c3c';
    }
    actualizarCarrito(); // Inicializa el carrito

});
