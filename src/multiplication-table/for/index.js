//Escreva um algoritmo que apresente a tabuada de um número n, começando por n x 1 até nx 10. Lembre-se de organizar os cálculos em ordem crescente e de apresentar o resultado de cada multiplicação

import promptSync from "prompt-sync";

const prompt = promptSync();

const nStr = prompt("Digite um número para tabuada: ");
const n = Number(nStr);

const mStr = prompt("Digite o limite para ser multiplicado: ");
const m = Number(mStr);

for (let i = 1; i <= m; i++) {
    console.log(n + " X " + i + " = " + n * i);
}