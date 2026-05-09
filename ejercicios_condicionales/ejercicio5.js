// Solicitar el salario de un empleado y aplicar un aumento del 10% si gana menos de 3000.

const prompt = require("prompt-sync")();

const salario = parseFloat(prompt("Ingrese el salario del empleado: "));

if (salario < 3000) {
    const aumento = salario * 0.10;
    const nuevoSalario = salario + aumento;
    console.log("el salario es menor a 3000, se le aplicará un aumento del 10%");
    console.log("el salario seria de", nuevoSalario);
} else {
    console.log("el salario es mayor o igual a 3000, no se le aplicará un aumento");
    console.log("el salario se mantiene en", salario);
}