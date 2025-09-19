/* Objetivo del programa: Agregar nombres, validar su entrada,
   visualizar la lista de nombres ingresados, sortear aleatoriamente parejas de nombres. */


let amigos = [];
let fueSorteado = false;

//Iniciamos agregando nombres. 
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombreAmigo = input.value.trim();

    // Validamos que el ingreso no esté vacío
    if (nombreAmigo === "") {
        alert("Ingrese un nombre válido");
        return;
    }

    // Validamos que sean solo letras y espacios
    let regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    if (!regex.test(nombreAmigo)) {
        alert("Solo se permiten letras y espacios.");
        input.value = "";
        return;
    }

    // Validamos que no se repita la persona ingresada
    if (amigos.includes(nombreAmigo)) {
        alert("Ese amigo ya fue agregado. Por favor, ingrese un nombre distinto.");
        input.value = "";
        return;
    }

    // Para la prueba, utilizamos un límite de participantes (Puede ajustarse o eliminarse)
    if (amigos.length >= 10) {
        alert("Por el momento, no pueden agregarse más participantes.");
        input.value = "";
        return;
    }

    // Si ya se sorteó antes, limpiamos resultados
    if (fueSorteado) {
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = "";
        fueSorteado = false; 
    }

    // Agregar amigo
    amigos.push(nombreAmigo);

    // Actualizamos lista visible
    actualizarLista();

    // Limpiamos el input
    input.value = "";
}

function actualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    // Validamos un mínimo de 3 amigos para que el sorteo tenga sentido
    if (amigos.length < 3) {
        alert("Debe agregar al menos 3 participantes para realizar el sorteo.");
        return;
    }

    if (fueSorteado) {
        alert("Ya se realizó un sorteo. Recargue la página o agregue más amigos para reiniciar.");
        return;
    }

    // Copia y mezcla la lista
    let sorteados = [...amigos];
    mezclarArray(sorteados);

    // Evitamos que alguien sea asignado a sí mismo
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] === sorteados[i]) {
            mezclarArray(sorteados);
            i = -1; // reiniciar chequeo
        }
    }

    // Mostramos los resultados
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpiar resultados previos

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i] + ": su amigo secreto será -> " + sorteados[i];
        resultado.appendChild(li);
    }

    fueSorteado = true;
}

// Función para mezclar un array (Tomado del algoritmo de Fisher-Yates)
function mezclarArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}
