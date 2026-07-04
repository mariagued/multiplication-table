//Elabore um algoritmo que leia uma sequência de números inteiros informados pelo usuário e calcule a soma dos números lidos. A entrada de dados deve ser encerrada quando o usuário digitar zero. Então o algoritmo deve exibir o resultado da soma.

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