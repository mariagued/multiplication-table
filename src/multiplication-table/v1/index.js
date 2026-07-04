// Escreva um algoritmo que apresente a tabuada de um numero n, comecando por n x 1 até n x 10. Lembre-se de organizar os calculos em ordem crescente e de apresentar o resultado de cada multiplicacao.


import promptSync from "prompt-sync";

const prompt = promptSync () ;

const nStr = prompt ("Digite um número: ");
const n = Number (nStr) ;
printMultiplicationTable(n);

function printMultiplicationTable(n) {
    console.log(n + " X " + 1 + " = " + (n * 1));
    console.log(n + " X " + 2 + " = " + (n * 2));
    console.log(n + " X " + 3 + " = " + (n * 3));
    console.log(n + " X " + 4 + " = " + (n * 4));
    console.log(n + " X " + 5 + " = " + (n * 5));
    console.log(n + " X " + 6 + " = " + (n * 6));
    console.log(n + " X " + 7 + " = " + (n * 7));
    console.log(n + " X " + 8 + " = " + (n * 8));
    console.log(n + " X " + 9 + " = " + (n * 9));
    console.log(n + " X " + 10 + " = " + (n * 10));
}