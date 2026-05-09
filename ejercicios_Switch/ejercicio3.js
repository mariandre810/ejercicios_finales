// Solicitar al usuario una letra y determinar si es vocal o consonante.

const prompt = require("prompt-sync")();

let letra = prompt("Ingrese una letra: ");
let letras = letra.toLowerCase(); ;


switch (letras) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("La letra es una vocal.");
    break;
  default:
    if (letras > "a" && letras < "z") {
      console.log("la letra es una consonante.");
    } else {
        console.log( "La letra no es válida.");
    }
    break;
}