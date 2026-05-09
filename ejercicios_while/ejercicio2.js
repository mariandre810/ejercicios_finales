// Pedir números hasta que el usuario ingrese el número 0.

const prompt = require("prompt-sync")();

let numero;

while (numero !== 0) {
    numero = parseFloat(prompt("Ingrese un número (0 para salir):"));
    if (numero !== 0) {
        console.log("Número ingresado: " + numero);
    } else {
        console.log("Número 0 ingresado. Saliendo del programa.");
    }
}