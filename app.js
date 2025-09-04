// Elementos del DOM
const pokemonGrid = document.getElementById('pokemon-grid');
const loading = document.getElementById('loading');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Variables
let pagina = 0;
const pokemonPorPagina = 10;

// Mostrar/ocultar loading
function mostrarLoading(mostrar) {
    loading.className = mostrar ? 'text-center m-3' : 'text-center m-3 d-none';
}

// Obtener Pokemon
async function obtenerPokemon(pagina) {
    mostrarLoading(true);
    
    try {
        const inicio = pagina * pokemonPorPagina;
        const url = `https://pokeapi.co/api/v2/pokemon?limit=${pokemonPorPagina}&offset=${inicio}`;
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        
        let html = '';
        
        for (const pokemon of datos.results) {
            const pokemonRespuesta = await fetch(pokemon.url);
            const pokemonDatos = await pokemonRespuesta.json();
            
            html += `
                <div class="col-12 col-md-6 mb-3">
                    <div class="card">
                        <img src="${pokemonDatos.sprites.front_default}" 
                             class="card-img-top p-3" 
                             alt="${pokemonDatos.name}">
                        <div class="card-body">
                            <h5 class="card-title text-center">${pokemonDatos.name}</h5>
                            <p class="text-center">
                                Tipo: ${pokemonDatos.types[0].type.name}
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }
        
        pokemonGrid.innerHTML = html;
        
        // Habilitar/deshabilitar botones
        prevBtn.disabled = pagina === 0;
        nextBtn.disabled = !datos.next;
        
    } catch (error) {
        console.error('Error:', error);
        pokemonGrid.innerHTML = '<p class="text-center">Error al cargar Pokemon</p>';
    }
    
    mostrarLoading(false);
}

// Eventos de botones
prevBtn.onclick = () => {
    if (pagina > 0) {
        pagina--;
        obtenerPokemon(pagina);
    }
};

nextBtn.onclick = () => {
    pagina++;
    obtenerPokemon(pagina);
};

// Cargar primera página
obtenerPokemon(0);