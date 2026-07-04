import promptSync from "prompt-sync";
const prompt = promptSync();

const n1Str = prompt("Enter the first number: ");
const operador = prompt("Enter an operator (+, -, *, /): ");
const n2Str = prompt("Enter the second number: ");

const n1 = Number(n1Str);
const n2 = Number(n2Str);

let r;
switch (operador) {
    case "+":
        r = n1 + n2;
        console.log(n1 + " + " + n2 + " = " + r);
        break;
    case "-":
        r = n1 - n2;
        console.log(n1 + " - " + n2 + " = " + r);
        break;
    case "*":
        r = n1 * n2;
        console.log(n1 + " * " + n2 + " = " + r);
        break;
    case "/":
        if (n2 === 0) {
            console.log("Error: Division by zero is not allowed.");
        }
        r = n1 / n2;
        console.log(n1 + " / " + n2 + " = " + r);
        break;
    default:
        console.log("Invalid operator");
}