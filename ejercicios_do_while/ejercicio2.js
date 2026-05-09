// Pedir una contraseña hasta que sea correcta.

const prompt = require("prompt-sync")();


const contraseñaCorrecta = "12345";
let contraseñaIngresada;

do {
    contraseñaIngresada = prompt("Ingrese la contraseña: ");
    if (contraseñaIngresada !== contraseñaCorrecta) {
        console.log("Contraseña incorrecta. Intente nuevamente.");
    } else {
        console.log("Contraseña correcta. Acceso permitido.");
    }
} while (contraseñaIngresada !== contraseñaCorrecta);
