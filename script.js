let listaJugadoresGlobal = []
let inputBuscador = document.getElementById('buscador');
let divListaJugadores = document.getElementById('lista-jugadores');

// Esta función recibe un array de jugadores y los muestra en la página
function mostrarJugadoresEnPantalla (listaJugadores){
    let listaHtmlJugadores = ""
    listaJugadores.forEach((jugadores) => {
        listaHtmlJugadores += `<li>${jugadores.nombre} - ${jugadores.edad} años
        <button class="btn-borrar" data-id="${jugadores.id}">Borrar</button></li>`;       
    });
    divListaJugadores.innerHTML = listaHtmlJugadores
}

divListaJugadores.addEventListener('click',
    fetch('http://localhost:1234/jugadores', {
        method: 'DELETE',
}))

//datos del servidor
fetch('http://localhost:1234/jugadores')
    .then(response => response.json())
    .then(jugadoresBackend => {
        listaJugadoresGlobal = jugadoresBackend;
        // Dibujamos la lista completa por primera vez
        mostrarJugadoresEnPantalla(listaJugadoresGlobal);
    });

//cuando el usuario escribe
inputBuscador.addEventListener('input', (event) => {
    let textoFiltro = event.target.value.toLowerCase();
    let jugadoresFiltrados = listaJugadoresGlobal.filter((jugador) => 
        jugador.nombre.toLowerCase().includes(textoFiltro)
    )
    mostrarJugadoresEnPantalla(jugadoresFiltrados);
    
});

let nombre = document.getElementById('nombre')
let edad = document.getElementById('edad')
let botonGuardar = document.getElementById('guardar-usuario')

botonGuardar.addEventListener('click', (event)=>{
    console.log(event.target.value)
    let nuevoJugador = {nombre:nombre.value , edad: edad.value};
fetch('http://localhost:1234/jugadores', {
    method: 'POST',
    headers:{
        'Content-type' : 'application/json'
    },
    body : JSON.stringify(nuevoJugador)
}) 
.then(response => response.json())
.then(jugadorCreado =>{
    //1. Sumamos nuevo jugador a lista global
    listaJugadoresGlobal.push(jugadorCreado)
    //2. volvemos a pintar lista en html
    mostrarJugadoresEnPantalla(listaJugadoresGlobal)
    //3.limpiar input de formulario
    nombre.value="";
    Number(edad.value)="";
})
})

