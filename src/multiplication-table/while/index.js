//A entrada em dois números inteiros, n e m. O número n representa o valor base da tabuada, e m indica até qual multiplicador a tabuada de n deve ser calculado.

import promptSync from "prompt-sync";

const prompt = promptSync();

const nStr = prompt("Digite um número para tabuada: ");
const n = Number(nStr);

const mStr = prompt("Digite o limite para ser multiplicado: ");
const m = Number(mStr);

let i = 1;

while (i <= m) {
    console.log(n + " X " + i + " = " + (n * i));
    i++;
}