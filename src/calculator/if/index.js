import PromptSync from "prompt-sync";

const prompt = PromptSync();

const n1Str = prompt("Enter the first number: ");
const operador = prompt("Enter an operator (+, -, *, /): ");
const n2Str = prompt("Enter the second number: ");

const n1 = Number(n1Str);
const n2 = Number(n2Str);

if (operador === "+") {
    const r = n1 + n2;
    console.log(n1 + " + " + n2 + " = " + r);  
} else if (operador === "-") {
    const r = n1 - n2;
    console.log(n1 + " - " + n2 + " = " + r);
} else if (operador === "*") {
    const r = n1 * n2;
    console.log(n1 + " * " + n2 + " = " + r);
} else if (operador === "/") {
    if (n2 === 0) {
        console.log("Error: Division by zero is not allowed.");
    } else {
        const r = n1 / n2;
        console.log(n1 + " / " + n2 + " = " + r);
    }
} else {
    console.log("Invalid operator");
}