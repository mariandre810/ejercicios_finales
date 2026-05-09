// Crear un menú de opciones (1. Sumar, 2. Restar, 3. Multiplicar, 4. Salir) y mostrar un mensaje según la opción elegida.

const prompt = require('prompt-sync')();

let opcion = parseInt(prompt("Ingrese una opción : 1. Sumar, 2. Restar, 3. Multiplicar, 4. Salir :"));
switch (opcion) {
    case 1:
        console.log("Has elegido sumar.");  
        break;
    case 2:
        console.log("Has elegido restar.");
        break;
    case 3:
        console.log("Has elegido multiplicar.");
        break;  
    case 4:
        console.log("Has elegido salir.");
        break; 
    default:
        console.log("Opción inválida. Por favor, ingrese una opción del 1 al 4.");
}