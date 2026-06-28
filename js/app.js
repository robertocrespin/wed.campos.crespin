// Base de datos confiable con descripciones de empaques reales
const productos = [
    {
        id: 1,
        tag: "Destacado",
        nombre: "Miel Néctar Dorado",
        descripcion: "Miel pura de abeja de excelente calidad, 100% natural, ideal para endulzar tus comidas de forma saludable. Contenido neto de 1000ml.",
        imagen: "imagenes/miel.png"
    },
    {
        id: 2,
        tag: "Esenciales",
        nombre: "Salsa de Soya Soreli",
        descripcion: "Salsa de soya sazonadora tradicional con un sabor auténtico, ideal para complementar recetas y comidas orientales. Cont. Neto 172 ml.",
        imagen: "imagenes/soya.png"
    },
    {
        id: 3,
        tag: "Esenciales",
        nombre: "Salsa Inglesa del Chef",
        descripcion: "Salsa estilo Worcestershire premium con la consistencia exacta para sazonar carnes, caldos y mariscos. Cont. Neto 148 ml.",
        imagen: "imagenes/inglesa.png"
    },
    {
        id: 4,
        tag: "Más Vendido",
        nombre: "Tomato Ketchup Great Value",
        descripcion: "Salsa de tomate clásica de consistencia suave, elaborada sin colorantes, saborizantes ni conservantes artificiales. Cont. Neto 396g.",
        imagen: "imagenes/tomate.png"
    },
    {
        id: 5,
        tag: "Listo para calentar",
        nombre: "Ricas  Alitas ",
        descripcion: "Deliciosas alitas de pollo congeladas listas para calentar y comer, perfectamente sazonadas con salsa dulce picante. Peso neto 230g.",
        imagen: "imagenes/a.jpg"
    },
    {
        id: 6,
        tag: "Congelados",
        nombre: "chorizo de tusa",
        descripcion: "Crujientes bocadillos elaborados con pechuga de pollo empanizada de rápido cocimiento, listos para freír o dorar. Peso neto 200g.",
        imagen: "imagenes/nuget.jpg"
    },
    {
        id: 7,
        tag: "Para niños",
        nombre: "sardina de tomate",
        descripcion: "sardina de  tomate echa para que comas lo mejoe de lo mejor",
        imagen: "imagenes/b.png"
    },
    {
        id: 8,
        tag: "Favorito",
        nombre: "don fino ",
        descripcion: "Don Fino Sabor a Pavo: Alimento para gatos con delicioso sabor a pavo, formulado para brindar una nutrición completa y balanceada, ayudando a mantener la salud y vitalidad de tu mascota",
        imagen: "imagenes/c.png"
    }
];

// Asignación del precio requerido por el usuario
const PRECIO_PRODUCTO = 12.00;

// Renderizar las tarjetas dinámicamente en el HTML
function renderizarCatalogo() {
    const grid = document.getElementById('grid-productos');
    if (!grid) return;

    grid.innerHTML = ''; 

    productos.forEach(prod => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('product-card');

        tarjeta.innerHTML = `
            <div class="product-image-container">
                <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.style.display='none'; this.parentNode.innerText='[Imagen: ${prod.nombre}]'">
            </div>
            <div class="product-info">
                <div>
                    <div class="product-tag">${prod.tag}</div>
                    <h3 class="product-name">${prod.nombre}</h3>
                    <p class="product-desc">${prod.descripcion}</p>
                </div>
                <div class="product-meta">
                    <span class="product-price">$${PRECIO_PRODUCTO.toFixed(2)}</span>
                    <button class="btn-add" onclick="alertaCarrito('${prod.nombre}')">Agregar</button>
                </div>
            </div>
        `;
        grid.appendChild(tarjeta);
    });
}

// Acción interactiva del botón
function alertaCarrito(nombre) {
    const toast = document.getElementById('toast-notificacion');
    if (!toast) return;

    toast.innerText = `Añadido: ${nombre} al carrito exitosamente`;
    toast.style.display = 'block';
    
    // Desaparece automáticamente a los 2.5 segundos
    setTimeout(() => {
        toast.style.display = 'none';
    }, 2500);
}

// Iniciar la carga al abrir el sitio web
window.onload = renderizarCatalogo;