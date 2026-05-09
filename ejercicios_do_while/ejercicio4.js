// Mostrar un menú al menos una vez y repetir hasta elegir salir

const prompt = require("prompt-sync")();

let opcion;

do {
    console.log("Menú:");
    console.log("1. Opción 1");
    console.log("2. Opción 2");
    console.log("3. Salir");
    opcion = prompt("Seleccione una opción (1-3): ");
    if (opcion === "1") {
        console.log("Has seleccionado la Opción 1.");
    } else if (opcion === "2") {
        console.log("Has seleccionado la Opción 2.");
    } else if (opcion === "3") {
        console.log("Saliendo del programa.");
    } else {
        console.log("Opción no válida. Por favor, intente nuevamente.");
    }
} while (opcion !== "3");