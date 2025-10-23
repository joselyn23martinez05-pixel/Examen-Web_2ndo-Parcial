const personajes = [
    {
        nombre: "Mario",
        imagen: "img/mario.jpg",
        descripcion: "El fontanero italiano más famoso, siempre listo para salvar el día."
    },
    {
        nombre: "Luigi",
        imagen: "img/luigi.png",
        descripcion: "El hermano de Mario, valiente pero un poco miedoso."
    },
    {
        nombre: "Peach",
        imagen: "img/peach.jpg",
        descripcion: "La princesa del Reino Champiñón, elegante y fuerte."
    },
    {
        nombre: "Bowser",
        imagen: "img/browser.jpeg",
        descripcion: "El rey de los Koopas, villano clásico con un gran ego."
    },
    {
        nombre: "Greninja",
        imagen: "img/Greninja.jpeg",
        descripcion: "Un Pokémon ágil y astuto, experto en técnicas de agua."
    },
    {
        nombre: "Ash Ketchum",
        imagen: "img/ash.jpeg",
        descripcion: "El entrenador Pokémon más famoso, siempre en busca de nuevos desafíos."
    },
    {
        nombre: "Pikachu",
        imagen: "img/pikachu.jpeg",
        descripcion: "El Pokémon eléctrico más adorable, compañero de Ash."
    },
    {
        nombre: "Litten",
        imagen: "img/litten.jpeg",
        descripcion: "El Pokémon de tipo fuego, siempre listo para la batalla."
    }
];

// Función para generar el grid de personajes
function generarGrid() {
    const grid = document.getElementById('personajes-grid');
    personajes.forEach((personaje, index) => {
        const columna = document.createElement('div');
        columna.className = 'column is-4'; // 3 columnas por fila
        columna.innerHTML = `
            <div class="box personaje-card" data-index="${index}">
                <figure class="image is-80% is-inline-block">
                    <img src="${personaje.imagen}" alt="${personaje.nombre}">
                </figure>
                <p class="has-text-centered mt-2"><strong>${personaje.nombre}</strong></p>
            </div>
        `;
        grid.appendChild(columna);
    });
}

// Función para mostrar detalles al hacer clic
function mostrarDetalle(index) {
    const personaje = personajes[index];
    const detalle = document.getElementById('detalle-personaje');
    detalle.innerHTML = `
        <h2 class="title">${personaje.nombre}</h2>
        <figure class="image is-256x256 is-inline-block">
            <img class="detalle-imagen" src="${personaje.imagen}" alt="${personaje.nombre}">
        </figure>
        <p class="mt-4">${personaje.descripcion}</p>
    `;
}

// Event listeners para los clics
document.addEventListener('DOMContentLoaded', () => {
    generarGrid();
    // Agregar event listeners a cada card
    document.querySelectorAll('.personaje-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const index = e.currentTarget.getAttribute('data-index');
            mostrarDetalle(index);
        });
    });
});