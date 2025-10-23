const personajes = [
    {
        nombre: "Mario",
        imagen: "https://via.placeholder.com/150?text=Mario",
        descripcion: "El fontanero italiano más famoso, siempre listo para salvar el día."
    },
    {
        nombre: "Luigi",
        imagen: "https://via.placeholder.com/150?text=Luigi",
        descripcion: "El hermano de Mario, valiente pero un poco miedoso."
    },
    {
        nombre: "Peach",
        imagen: "https://via.placeholder.com/150?text=Peach",
        descripcion: "La princesa del Reino Champiñón, elegante y fuerte."
    },
    {
        nombre: "Bowser",
        imagen: "https://via.placeholder.com/150?text=Bowser",
        descripcion: "El rey de los Koopas, villano clásico con un gran ego."
    },
    {
        nombre: "Zelda",
        imagen: "https://via.placeholder.com/150?text=Zelda",
        descripcion: "La princesa sabia de Hyrule, maestra de la magia."
    },
    {
        nombre: "Link",
        imagen: "https://via.placeholder.com/150?text=Link",
        descripcion: "El héroe silencioso de Hyrule, armado con espada y escudo."
    },
    {
        nombre: "Pikachu",
        imagen: "https://via.placeholder.com/150?text=Pikachu",
        descripcion: "El Pokémon eléctrico más adorable, compañero de Ash."
    },
    {
        nombre: "Eevee",
        imagen: "https://via.placeholder.com/150?text=Eevee",
        descripcion: "El Pokémon de evolución múltiple, tierno y versátil."
    }
];

// Función para generar el grid de personajes
function generarGrid() {
    const grid = document.getElementById('personajes-grid');
    personajes.forEach((personaje, index) => {
        const columna = document.createElement('div');
        columna.className = 'column is-6'; // 2 columnas por fila
        columna.innerHTML = `
            <div class="box personaje-card" data-index="${index}">
                <figure class="image is-128x128 is-inline-block">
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