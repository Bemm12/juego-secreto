let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    // Si ya sorteamos todos los números
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles. Reiniciando el juego...');
        reiniciarJuegoAutomatico(); // Llamar a la función para reiniciar el juego
        return; // Agregar este return
    } else {
        // Verifica si el número generado ya está en la lista de números sorteados
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            console.log("Número repetido, generando uno nuevo...");
            return generarNumeroSecreto(); // Recursividad
        } else {
            // Si el número no está en la lista, lo agrega a la lista
            listaNumerosSorteados.push(numeroGenerado);
            console.log(listaNumerosSorteados);
            console.log("Número generado: " + numeroGenerado);
            console.log("Lista de números sorteados: " + listaNumerosSorteados);
            return numeroGenerado; // Retorna el número generado
        }
    }
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}


function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
     if (listaNumerosSorteados.length < numeroMaximo) { // Agregar esta condición
    numeroSecreto = generarNumeroSecreto();
    console.log("el numero secreto es", numeroSecreto)
     }
    intentos = 1;
    console.log(numeroSecreto);
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números 
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

function reiniciarJuegoAutomatico() {
    listaNumerosSorteados = []; // Limpiar la lista de números sorteados
    reiniciarJuego(); // Llamar a la función para reiniciar el juego
}

condicionesIniciales();

function verificarIntento() {
    // Captura el valor del input y lo convierte a número
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos)

    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');



    } else {

        // el usuario no acerto
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;





}
