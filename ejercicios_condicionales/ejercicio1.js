//Solicitar la edad de una persona y mostrar si es mayor o menor de edad.

const prompt = require("prompt-sync")();

const edad = parseInt(prompt("Ingrese su edad: "));

if (edad >= 18) {
  console.log("Eres mayor de edad.");
} else {
  console.log("Eres menor de edad.");
}