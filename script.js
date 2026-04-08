const tituloPosicion = document.getElementById("titulo-posicion")
const contenedorCartas = document.getElementById("coleccion-cartas")
const botonSiguientePosicion = document.getElementById("boton-siguiente-posicion")
const botonAnteriorPosicion = document.getElementById("boton-anterior-posicion")
const seccionConvocatoria = document.getElementById("seccion-convocatoria")
const seccionLista = document.getElementById("seccion-lista")
const interfazDt = document.getElementById("interfaz-dt")
const posicionesPlural = {
    "Arquero": "Arqueros",
    "Defensor": "Defensores",
    "Mediocampista": "Mediocampistas",
    "Delantero": "Delanteros"
};


let contadorConvocadosUI = document.getElementById("contador-convocados")
let todosLosJugadores = [];
let posicionActual = 0;
let posiciones = ["Arquero", "Defensor", "Mediocampista", "Delantero"];
let listaConvocados = [];
let listaConvocadosUI = document.getElementById("lista-convocados")
let banderaFinal = false;

async function cargarDatos(){
    const respuesta = await fetch("jugadores.json")
    const datos = await respuesta.json()

    console.log(datos)
    todosLosJugadores = datos
    const soloArqueros = filtrarJugadores("Arquero")

    console.log(soloArqueros)
    armarCartas("Arquero")
}


function filtrarJugadores (posicion){
    let posicionElegida = todosLosJugadores.filter(jugadores => jugadores.posicion === posicion)
    return posicionElegida
}

function armarCartas(posicion){
    let jugadores = filtrarJugadores(posicion)
    contenedorCartas.innerHTML = "";

    tituloPosicion.innerHTML = posicionesPlural[posicion] + " disponibles"

    jugadores.forEach(jugador =>{
        let yaFueElegido = listaConvocados.includes(jugador.nombre);
        let claseExtra = yaFueElegido ? "carta-elegida" : "";
        contenedorCartas.innerHTML += `
        <div class= "carta ${claseExtra}"> 
        <img src="${jugador.foto}" alt = "${jugador.nombre}" class="imagen-jugador">
        <h3>${jugador.nombre}</h3>
        <p>Edad: ${jugador.edad}</p>
        <p>Club: ${jugador.equipo}</p>
        <p>Posicion: ${jugador.posicion}</p>
        ${jugador.detalle ? `<p>Detalle: ${jugador.detalle}</p>` : ""}
            
        <button onclick="convocarJugador('${jugador.nombre}')">Convocar</button>
        </div>
        `
        
    })
}


function convocarJugador(nombreElegido){
    let yaEstaEnLista = listaConvocados.some(nombre => nombre === nombreElegido)

    if (yaEstaEnLista){
        alert("Ya se encuentra en la lista.")
    } else if (listaConvocados.length == 26){
        alert("La lista ya está llena.")
    }else{
        listaConvocados.push(nombreElegido)
        actualizarListaVisual()
        armarCartas(posiciones[posicionActual])
        console.log("Perfecto, jugador convocado.")
    }
}

function actualizarListaVisual(){

    listaConvocadosUI.innerHTML = ""
    listaConvocados.forEach((jugador, indice) => {
        listaConvocadosUI.innerHTML += `<li> ${jugador} 
                                            <button id="boton-sacar-jugador"  onclick="sacarJugador(${indice})"> X </button>
                                        </li>`
    })
    contadorConvocadosUI.innerText = listaConvocados.length
}

function sacarJugador(i){
    listaConvocados.splice(i, 1)
    if (banderaFinal === false){  
        actualizarListaVisual()
    }else{
        let acumulador = ""
        interfazDt.classList.add("contenedor-centrado-final");
        listaConvocados.forEach((jugador, indice) =>{
            acumulador += `<li>${jugador}
            <button id="boton-sacar-jugador"  onclick="sacarJugador(${indice})"> X </button>
            </li>`
        })
        interfazDt.innerHTML = ""
        interfazDt.innerHTML = `
        <div class="diseño-resumen">
            <h2>Lista final</h2>
            <ul> ${acumulador}
             </ul>
            <p> Total convocados: ${listaConvocados.length}/26 </p>

        </div>
    `
    }
    
}

botonSiguientePosicion.addEventListener("click", ()=>{
    if (posicionActual < posiciones.length - 1){
        posicionActual = posicionActual + 1;
        armarCartas(posiciones[posicionActual])
        actualizarBotones()
    }else{
        resumenFinal()
        }
    
    
})

botonAnteriorPosicion.addEventListener("click", ()=>{
    if(posicionActual > 0){
        posicionActual -= 1;
        armarCartas(posiciones[posicionActual])
        actualizarBotones()
    }
})

function actualizarBotones(){
    if(posicionActual === 0){
        botonAnteriorPosicion.style.visibility = "hidden"
    }else{
        botonAnteriorPosicion.style.visibility = "visible"
    }

    if (posicionActual < posiciones.length - 1){
        botonSiguientePosicion.innerText = "Siguiente posicion"
    }else{
        botonSiguientePosicion.innerText = "Finalizar convocatoria"
    }
}


function resumenFinal(){
    let acumulador = "";
    banderaFinal = true;
    interfazDt.classList.add("contenedor-centrado-final");
    listaConvocados.forEach((jugador, indice) =>{
        acumulador += `<li>${jugador}
        <button id="boton-sacar-jugador" onclick="sacarJugador(${indice})"> X </button>
        </li>`
    })
    interfazDt.innerHTML = ""
    interfazDt.innerHTML = `
        <div class="diseño-resumen">
            <h2>Lista final</h2>
            <ul> ${acumulador}
             </ul>
            <p> Total convocados: ${listaConvocados.length}/26 </p>
            <button id="boton-reiniciar" onclick="reiniciarApp()">Empezar de nuevo 🔄</button>

        </div>
    `
    return banderaFinal
}

function reiniciarApp(){
    const confirmar = confirm("¿Estás seguro de que querés borrar toda la lista y empezar de cero?")

    if (confirmar){
        location.reload();
    }
}

cargarDatos()