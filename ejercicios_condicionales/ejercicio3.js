// Solicitar una nota (0 a 100) y mostrar si el estudiante aprobó o reprobó.

const prompt = require("prompt-sync")();

const nota = parseFloat(prompt("Ingrese la nota del estudiante (0-100): "));

if (nota >= 60) {
  console.log("El estudiante aprobó.");
} else if (nota >= 0 && nota < 60) {
  console.log("El estudiante reprobó.");
} else {
  console.log("Nota inválida. Por favor ingrese un número entre 0 y 100.");
}