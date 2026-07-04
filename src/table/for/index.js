import promptSync from "prompt-sync";

const prompt = promptSync();

const nStr = prompt("Digite um número para tabuada: ");
const n = Number(nStr);

const mStr = prompt("Digite o limite para ser multiplicado: ");
const m = Number(mStr);

for (let i = 1; i <= m; i++) {
    console.log(n + " X " + i + " = " + n * i);
}