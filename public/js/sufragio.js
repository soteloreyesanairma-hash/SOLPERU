const API = '/api/sufragio'

//Gestion del DOM
const formDni = document.getElementById("formDni")
const dni = document.getElementById("dni")
const mensaje = document.getElementById("mensaje")
const seccionVoto = document.getElementById("seccionVoto")
const saludo = document.getElementById("saludo")
const selectProceso = document.getElementById("selectProceso")
const listaCandidatos = document.getElementById("listaCandidatos")
const confirmarVoto = document.getElementById("confirmarVoto")

//Datos que guardamos mientras la persona vota
let trabajador = null          //el trabajador que validó su DNI
let candidatoElegido = null    //el id del candidato que eligió

//Mostrar un mensaje de error debajo del DNI
function mostrarMensaje(texto){
  mensaje.textContent = texto
  mensaje.className = 'mensaje error'
}

//Paso 1: validar el DNI
async function validarDni(numero){
  try{
    const respuesta = await fetch(`${API}/dni/${numero}`)
    const resultado = await respuesta.json()

    if(!resultado.ok){
      mostrarMensaje(resultado.message)
      seccionVoto.classList.add("oculto")
      return;
    }

    trabajador = resultado.data
    mensaje.textContent = ''
    saludo.textContent = `Bienvenido(a), ${trabajador.nombres} ${trabajador.apellidos}`
    seccionVoto.classList.remove("oculto")
    cargarProcesos()
  }catch(e){
    console.error(e)
  }
}

//Paso 2: llenar la lista con los procesos habilitados
async function cargarProcesos(){
  try{
    const respuesta = await fetch(`${API}/procesos`)
    const resultado = await respuesta.json()

    if(resultado.data.length === 0){
      mostrarMensaje('No hay procesos habilitados para sufragar')
      seccionVoto.classList.add("oculto")
      return;
    }

    selectProceso.innerHTML = ''
    resultado.data.forEach(p => {
      selectProceso.innerHTML += `<option value="${p.id_proceso}">${p.procesos}</option>`
    })

    //Mostramos los candidatos del primer proceso de la lista
    cargarCandidatos(selectProceso.value)
  }catch(e){
    console.error(e)
  }
}

//Dibujar los candidatos del proceso elegido
async function cargarCandidatos(idProceso){
  try{
    candidatoElegido = null
    confirmarVoto.disabled = true

    const respuesta = await fetch(`${API}/procesos/${idProceso}/candidatos`)
    const resultado = await respuesta.json()

    if(!resultado.ok){
      listaCandidatos.innerHTML = `<p>${resultado.message}</p>`
      return;
    }

    listaCandidatos.innerHTML = ''
    resultado.data.forEach(c => {
      listaCandidatos.innerHTML += `
      <div class="candidato" data-id="${c.id_candidato}">
        <h4>${c.candidato}</h4>
        <p>${c.slogan}</p>
      </div>
      `
    })

    //Paso 3: al hacer clic en un candidato, lo marcamos como elegido
    const tarjetas = document.querySelectorAll(".candidato")
    tarjetas.forEach(tarjeta => {
      tarjeta.addEventListener("click", function(){
        tarjetas.forEach(t => t.classList.remove("seleccionado"))   //quitamos la marca a todos
        tarjeta.classList.add("seleccionado")                       //marcamos solo este
        candidatoElegido = tarjeta.dataset.id
        confirmarVoto.disabled = false
      })
    })
  }catch(e){
    console.error(e)
  }
}

formDni.addEventListener("submit", function(e){
  e.preventDefault()
  validarDni(dni.value.trim())
})

//Si cambia el proceso, mostramos sus candidatos
selectProceso.addEventListener("change", function(){
  cargarCandidatos(selectProceso.value)
})

//Paso 4: enviar el voto al backend (el mismo POST que probaste en Postman)
async function enviarVoto(){
  try{
    const respuesta = await fetch('/api/votos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id_trabajador: trabajador.id_trabajador,
        id_proceso: selectProceso.value,
        id_candidato: candidatoElegido
      })
    })
    const resultado = await respuesta.json()

    if(!resultado.ok){
      alert(resultado.message)    //ejemplo: "Este trabajador ya votó en este proceso"
      return;
    }

    alert('Voto registrado correctamente')

    //Dejamos la pantalla lista para la siguiente persona
    formDni.reset()
    seccionVoto.classList.add("oculto")
    trabajador = null
    candidatoElegido = null
  }catch(e){
    console.error(e)
  }
}

//Antes de enviar, pedimos confirmación
confirmarVoto.addEventListener("click", function(){
  if(confirm('¿Confirmas tu voto? No se podrá cambiar')){
    enviarVoto()
  }
})