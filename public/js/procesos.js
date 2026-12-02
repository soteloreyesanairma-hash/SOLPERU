const API = '/api/procesos'

//Gestion del DOM
const formBuscar = document.getElementById("formBuscar")
const cuerpoTabla = document.getElementById("cuerpoTabla")

//Caja del formulario de busqueda
const buscarId = document.getElementById("buscarId")
const mostrarTodos = document.getElementById("mostrarTodos")

//Renderizar los datos obtenidos de la API REST
function dibujarTabla(procesos){
  if (procesos.length === 0){
    cuerpoTabla.innerHTML = `<tr><td colspan="4" class="text-center">No hay procesos</td></tr>`
    return;
  }

  cuerpoTabla.innerHTML = ''

  procesos.forEach(p => {
    cuerpoTabla.innerHTML += `
    <tr>
      <td>${p.id}</td>
      <td>${p.procesos}</td>
      <td>${p.candidatos}</td>
      <td>${p.propuestas}</td>
    </tr>
    `
  })
}

//Obtener todos los procesos
async function cargarProcesos(){
  try{
    const respuesta = await fetch(API)
    const resultado = await respuesta.json()
    dibujarTabla(resultado.data)
  }catch(e){
    console.error(e)
  }
}

//Buscar un proceso por ID
async function buscarProceso(id){
  try{
    const respuesta = await fetch(`${API}/${id}`)
    const resultado = await respuesta.json()

    if(!resultado.ok){
      dibujarTabla([])
      return;
    }

    //Aquí data YA es un arreglo (varias filas), no hace falta usar [ ]
    dibujarTabla(resultado.data)
  }catch(e){
    console.error(e)
  }
}

formBuscar.addEventListener("submit", function(e){
  e.preventDefault()
  buscarProceso(buscarId.value)
})

mostrarTodos.addEventListener("click", function(){
  formBuscar.reset()
  cargarProcesos()
})

cargarProcesos()