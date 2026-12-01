const API = '/api/trabajadores'

//Gestion del DOM
const formProducto = document.getElementById("formProducto")
const formBuscar = document.getElementById("formBuscar")
const cuerpoTabla = document.getElementById("cuerpoTabla")

//Caja del formulario de busqueda
const buscarId = document.getElementById('buscarId')
const mostrarTodos = document.getElementById('mostrarTodos')

//Renderizar los datos obtenidos API REST en el cuerpo de la tabla
function dibujarTabla(trabajadores){
  //Si no hay productos registrados en la BD...
  if (trabajadores.length === 0){
    cuerpoTabla.innerHTML = `<tr><td colspan='6' class='text-center'>No hay trabajadores</td></tr>`
    return;
  }

  //Reiniciamos el cuerpo de la tabal
  cuerpoTabla.innerHTML = ''

  //Si encontramos productos (al menos 1)
  trabajadores.forEach(t => {
    cuerpoTabla.innerHTML += `
    <tr>
      <td>${t.id}</td>
      <td>${t.dni}</td>
      <td>${t.nombre}</td>
      <td>${t.apellidos}</td>
    </tr>
    `
  })
} //fin dibujarTabla()


//¿Como accedemos a los datos? -> BACKEND
async function cargarTrabajador(){
  try{
    //http://localhost:3001 <-> https://miempresa.com
    //Agregamos el valor API
    const respuesta = await fetch(API)
    const resultado = await respuesta.json()
    dibujarTabla(resultado.data)
  }catch(e){
    console.error(e)
  }
} 

async function buscarTrabajador(id){
  try{
    const respuesta = await fetch(`${API}/${id}`)
    const resultado = await respuesta.json()

    if(!resultado.ok){
      dibujarTabla([])
      return;
    }
    
    //Data es un objeto {} por lo que lo enviamos como arreglo [{}]
    dibujarTabla([resultado.data])
  }catch(e){
    console.error(e)
  }
}

formBuscar.addEventListener("submit", function(e){
  e.preventDefault()
  buscarTrabajador(buscarId.value)
})

mostrarTodos.addEventListener("click", function(){
  formBuscar.reset()
  cargarTrabajador()
})

cargarTrabajador()