const API = '/api/votos';

// Gestion del DOM
const formBuscar = document.getElementById("formBuscar");
const cuerpoTabla = document.getElementById("cuerpoTabla");

// Caja del formulario de busqueda
const buscarId = document.getElementById("buscarId");
const mostrarTodos = document.getElementById("mostrarTodos");

// Renderizar los datos obtenidos de la API REST
function dibujarTabla(votos) {
    if (votos.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="3" class="text-center">No hay votos</td>
            </tr>`;
        return;
    }

    cuerpoTabla.innerHTML = "";

    votos.forEach(v => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${v.id}</td>
                <td>${v.candidato}</td>
                <td>${v.votos}</td>
            </tr>
        `;
    });
}

// Obtener todos los votos
async function cargarVotos() {
    try {
        const respuesta = await fetch(API);
        const resultado = await respuesta.json();

        dibujarTabla(resultado.data);
    } catch (e) {
        console.error(e);
    }
}

// Buscar candidato por ID
async function buscarVoto(id) {
    try {
        const respuesta = await fetch(`${API}/${id}`);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            dibujarTabla([]);
            return;
        }

        dibujarTabla([resultado.data]);

    } catch (e) {
        console.error(e);
    }
}

// Buscar
formBuscar.addEventListener("submit", function(e) {
    e.preventDefault();
    buscarVoto(buscarId.value);
});

// Mostrar todos
mostrarTodos.addEventListener("click", function() {
    formBuscar.reset();
    cargarVotos();
});

// Cargar al iniciar
cargarVotos();