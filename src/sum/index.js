import PromptSync from "prompt-sync";

const prompt = PromptSync();

let soma = 0;
let n = 0;

do {
    const nStr = prompt("Enter a number (or type 'exit' to finish): ");
    n = Number(nStr);
    soma += n;

} while (n !== 0);

console.log("Soma: " + soma);