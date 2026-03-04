// Menú de la cafetería
const menuCafeteria = [
    { id: 1, nombre: "Café Espresso", precio: 1500, categoria: "Bebida" },
    { id: 2, nombre: "Latte Macchiato", precio: 2200, categoria: "Bebida" },
    { id: 3, nombre: "Flat White", precio: 2400, categoria: "Bebida" },
    { id: 4, nombre: "Medialuna de Manteca", precio: 800, categoria: "Pastelería" },
    { id: 5, nombre: "Tostado de Miga", precio: 3500, categoria: "Salado" },
    { id: 6, nombre: "Porción de Chocotorta", precio: 4200, categoria: "Pastelería" }
];

let carrito = [];

// DOM
const contenedorMenu = document.getElementById('contenedor-menu');
const contenedorCarrito = document.getElementById('contenedor-carrito');
const totalPrecioElement = document.getElementById('total-precio');
const btnVaciar = document.getElementById('btn-vaciar');
const btnFinalizar = document.getElementById('btn-finalizar');
const contenedorMensaje = document.getElementById('mensaje-compra');

// Events
document.addEventListener('DOMContentLoaded', () => {
    renderizarMenu();
    cargarCarritoDeStorage();
});

function renderizarMenu() {
    menuCafeteria.forEach((producto) => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'producto-card';
        tarjeta.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p class="precio">$${producto.precio}</p>
            <button class="btn-agregar" data-id="${producto.id}">Agregar al pedido</button>
        `;
        contenedorMenu.appendChild(tarjeta);
    });
}

function renderizarCarrito() {
    contenedorCarrito.innerHTML = '';

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío.</p>';
        totalPrecioElement.innerText = 'Total: $0';
        return;
    }

    let total = 0;

    carrito.forEach((item) => {
        const itemDOM = document.createElement('div');
        itemDOM.className = 'carrito-item';

        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        itemDOM.innerHTML = `
            <div class="detalle-item">
                <p><strong>${item.nombre}</strong></p>
                <p>Cant: ${item.cantidad} | Subtotal: $${subtotal}</p>
            </div>
            <div class="acciones-item">
                <button class="btn-restar" data-id="${item.id}">-1</button>
                <button class="btn-eliminar-todo" data-id="${item.id}">🗑️</button>
            </div>
        `;
        contenedorCarrito.appendChild(itemDOM);
    });

    totalPrecioElement.innerText = `Total: $${total}`;
}

contenedorMenu.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-agregar')) {
        const productoId = parseInt(e.target.getAttribute('data-id'));
        agregarAlCarrito(productoId);
    }
});

function agregarAlCarrito(id) {
    const productoSeleccionado = menuCafeteria.find(prod => prod.id === id);
    const productoEnCarrito = carrito.find(prod => prod.id === id);

    if (productoEnCarrito) {
        productoEnCarrito.cantidad++;
    } else {
        carrito.push({
            ...productoSeleccionado,
            cantidad: 1
        });
    }

    guardarCarritoEnStorage();
    renderizarCarrito();
}

contenedorCarrito.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-restar')) {
        const productoId = parseInt(e.target.getAttribute('data-id'));
        restarDelCarrito(productoId);
    }
    if (e.target.classList.contains('btn-eliminar-todo')) {
        const productoId = parseInt(e.target.getAttribute('data-id'));
        eliminarProductoTotalmente(productoId);
    }
});

function restarDelCarrito(id) {
    const productoEnCarrito = carrito.find(prod => prod.id === id);

    if (productoEnCarrito) {
        productoEnCarrito.cantidad--;

        if (productoEnCarrito.cantidad === 0) {
            eliminarProductoTotalmente(id);
        } else {
            guardarCarritoEnStorage();
            renderizarCarrito();
        }
    }
}

function eliminarProductoTotalmente(id) {
    carrito = carrito.filter(prod => prod.id !== id);
    guardarCarritoEnStorage();
    renderizarCarrito();
}

btnVaciar.addEventListener('click', () => {
    carrito = [];
    guardarCarritoEnStorage();
    renderizarCarrito();
});

function guardarCarritoEnStorage() {
    localStorage.setItem('carritoCafeteria', JSON.stringify(carrito));
}

function cargarCarritoDeStorage() {
    const carritoGuardado = localStorage.getItem('carritoCafeteria');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        renderizarCarrito();
    }
}

btnFinalizar.addEventListener('click', () => {
    if (carrito.length === 0) {
        mostrarMensaje("Tu carrito está vacío. ¡Agregá algo rico primero!", "error");
        return;
    }
    mostrarMensaje("¡Gracias por tu compra! Tu pedido está en preparación ☕", "exito");
    carrito = [];
    guardarCarritoEnStorage();
    renderizarCarrito();
});

function mostrarMensaje(texto, tipo) {
    contenedorMensaje.textContent = texto;
    contenedorMensaje.className = `mensaje ${tipo}`;
    setTimeout(() => {
        contenedorMensaje.className = "mensaje-oculto";
    }, 3000);
}