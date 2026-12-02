const API = '/api/trabajadores'

//Gestion del DOM
const formProducto = document.getElementById("formProducto")
const formBuscar = document.getElementById("formBuscar")
const cuerpoTabla = document.getElementById("cuerpoTabla")

const formTrabajador = document.getElementById("formTrabajador")
const dni = document.getElementById("dni")
const nombres = document.getElementById("nombres")
const apellidos = document.getElementById("apellidos")

//Formulario flotante
const fondoModal = document.getElementById("fondoModal")
const abrirModal = document.getElementById("abrirModal")
const cerrarModal = document.getElementById("cerrarModal")

const tituloModal = document.getElementById("tituloModal")
const btnGuardar = document.getElementById("btnGuardar")

//null = estamos creando; con un número = estamos editando ese trabajador
let idEditando = null

//Caja del formulario de busqueda
const buscarId = document.getElementById('buscarId')
const mostrarTodos = document.getElementById('mostrarTodos')

//Renderizar los datos obtenidos API REST en el cuerpo de la tabla
function dibujarTabla(trabajadores) {
  if (trabajadores.length === 0) {
    cuerpoTabla.innerHTML = `<tr><td colspan='5' class='text-center'>No hay trabajadores</td></tr>`
    return;
  }

  cuerpoTabla.innerHTML = ''

  trabajadores.forEach(t => {
    cuerpoTabla.innerHTML += `
    <tr>
      <td>${t.id_trabajador}</td>
      <td>${t.dni}</td>
      <td>${t.nombres}</td>
      <td>${t.apellidos}</td>
      <td>
        <button type="button" class="btn-solid theme-secondary btn-claro btn-pequeno btn-editar"
          data-id="${t.id_trabajador}"
          data-dni="${t.dni}"
          data-nombres="${t.nombres}"
          data-apellidos="${t.apellidos}">Editar</button>
      </td>
    </tr>
    `
  })

  //Cada botón Editar abre el formulario con los datos de su fila
  const botonesEditar = document.querySelectorAll(".btn-editar")
  botonesEditar.forEach(boton => {
    boton.addEventListener("click", function () {
      abrirEditar(boton.dataset)
    })
  })
} //fin dibujarTabla()


abrirModal.addEventListener("click", function () {
  idEditando = null
  formTrabajador.reset()
  tituloModal.textContent = "Nuevo trabajador"
  btnGuardar.textContent = "Registrar"
  fondoModal.classList.add("abierto")
})

//Abrir el formulario en modo edición, con los datos de la fila
function abrirEditar(datos) {
  idEditando = datos.id
  dni.value = datos.dni
  nombres.value = datos.nombres
  apellidos.value = datos.apellidos
  tituloModal.textContent = "Editar trabajador"
  btnGuardar.textContent = "Guardar cambios"
  fondoModal.classList.add("abierto")
}

cerrarModal.addEventListener("click", function () {
  fondoModal.classList.remove("abierto")
})

//Si hacen clic en la parte oscura (fuera de la caja), también se cierra
fondoModal.addEventListener("click", function (e) {
  if (e.target === fondoModal) {
    fondoModal.classList.remove("abierto")
  }
})

//Enviar los datos al backend (el mismo POST que probaste en Postman)
async function registrarTrabajador() {
  try {
    //Si hay un id en idEditando es PUT (actualizar); si no, POST (crear)
    const metodo = idEditando ? 'PUT' : 'POST'
    const url = idEditando ? `${API}/${idEditando}` : API

    const respuesta = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dni: dni.value,
        nombres: nombres.value,
        apellidos: apellidos.value
      })
    })
    const resultado = await respuesta.json()

    if (!resultado.ok) {
      alert(resultado.message)
      return;
    }

    formTrabajador.reset()
    idEditando = null
    fondoModal.classList.remove("abierto")
    cargarTrabajador()
  } catch (e) {
    console.error(e)
  }
}

//¿Como accedemos a los datos? -> BACKEND
async function cargarTrabajador() {
  try {
    //http://localhost:3001 <-> https://miempresa.com
    //Agregamos el valor API
    const respuesta = await fetch(API)
    const resultado = await respuesta.json()
    dibujarTabla(resultado.data)
  } catch (e) {
    console.error(e)
  }
}

async function buscarTrabajador(id) {
  try {
    const respuesta = await fetch(`${API}/${id}`)
    const resultado = await respuesta.json()

    if (!resultado.ok) {
      dibujarTabla([])
      return;
    }

    //Data es un objeto {} por lo que lo enviamos como arreglo [{}]
    dibujarTabla([resultado.data])
  } catch (e) {
    console.error(e)
  }
}

formBuscar.addEventListener("submit", function (e) {
  e.preventDefault()
  buscarTrabajador(buscarId.value)
})

mostrarTodos.addEventListener("click", function () {
  formBuscar.reset()
  cargarTrabajador()
})

formTrabajador.addEventListener("submit", function (e) {
  e.preventDefault()   //evita que el navegador recargue la página
  registrarTrabajador()
})

cargarTrabajador()