// Escreva um algoritmo que apresente a tabuada de um numero n, comecando por n x 1 até n x 10. Lembre-se de organizar os calculos em ordem crescente e de apresentar o resultado de cada multiplicacao.


import prompSync from "prompt-sync";
import {printMultiplicationTable} from "./multiplication-table.js";

const prompt = prompSync();

const nStr = prompt("Enter a number: ");
const n = Number(nStr);

printMultiplicationTable(n);