// Seleccionar elementos del DOM

const inputNota = document.getElementById("inputNota");

const btnAgregar = document.querySelector("#btnAgregar");

const listaNotas = document.querySelector("#listaNotas");


// Verificar que existen

console.log(inputNota);
console.log(btnAgregar);
console.log(listaNotas);


// Arreglo para guardar notas

let notas = [];


// Guardar en Local Storage

function guardarNotas(){

    localStorage.setItem("notas", JSON.stringify(notas));

    console.log("Notas guardadas");
}


// Crear nota en pantalla

function crearNota(textoNota){

    // Crear elemento li
    const li = document.createElement("li");

    li.textContent = textoNota;


    // Crear botón eliminar
    const btnEliminar = document.createElement("button");

    btnEliminar.textContent = "Eliminar";

    btnEliminar.classList.add("eliminar");


    // Evento eliminar
    btnEliminar.addEventListener("click", function(){

        listaNotas.removeChild(li);

        console.log("Nota eliminada:", textoNota);

        // Eliminar del arreglo
        notas = notas.filter(nota => nota !== textoNota);

        guardarNotas();
    });


    // Agregar botón al li
    li.appendChild(btnEliminar);

    // Agregar li a la lista
    listaNotas.appendChild(li);
}



// Evento agregar

btnAgregar.addEventListener("click", function(){

    const texto = inputNota.value.trim();

    // Validar input vacío
    if(texto === ""){

        alert("Escribe una nota");

        return;
    }

    // Guardar en arreglo
    notas.push(texto);

    // Mostrar en pantalla
    crearNota(texto);

    // Guardar en Local Storage
    guardarNotas();

    console.log("Nota agregada:", texto);

    // Limpiar input
    inputNota.value = "";

    // Regresar foco
    inputNota.focus();
});



// Cargar notas guardadas

window.addEventListener("DOMContentLoaded", function(){

    const notasGuardadas = localStorage.getItem("notas");

    if(notasGuardadas){

        notas = JSON.parse(notasGuardadas);

        notas.forEach(function(nota){

            crearNota(nota);
        });

        console.log("Notas cargadas:", notas.length);
    }
});