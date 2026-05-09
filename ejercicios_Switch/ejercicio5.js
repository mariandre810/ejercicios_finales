// Crear un programa que reciba una calificación (A, B, C, D o F) y muestre el significado de la nota (Excelente, Bueno, Regular, Deficiente, Reprobado).

const prompt = require('prompt-sync')();

let calificacion = prompt("Ingrese una calificación : a, b, c, d o f : ");

switch (calificacion.toLowerCase()) {
  case "a":
    console.log("Excelente");
    break;
  case "b":
    console.log("Bueno");
    break;
  case "c":
    console.log("Regular");
    break;
  case "d":
    console.log("Deficiente");
    break;
  case "f":
    console.log("Reprobado");
    break;
  default:
    console.log("Calificación no válida. Ingrese una calificación : a, b, c, d o f : ");
}
