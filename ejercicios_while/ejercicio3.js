// Sumar números mientras la suma sea menor a 100.

const prompt = require("prompt-sync")();

let suma = 0;
while (suma < 100) {
    let numero = parseFloat(prompt("Ingrese un número para sumar (suma actual: " + suma + "):"));
    suma = suma + numero;
}
console.log("La suma total es: " + suma);