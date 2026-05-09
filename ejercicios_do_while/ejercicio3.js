// Solicitar un número positivo; repetir mientras sea negativo.

const prompt = require("prompt-sync")();

let numero;

do {
    numero = parseFloat(prompt("Ingrese un número positivo:"));
    if (numero < 0) {
        console.log("Número negativo ingresado. Por favor, intente nuevamente.");
    }
}while (numero < 0);

console.log("Número positivo ingresado: " + numero);