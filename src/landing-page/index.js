//Uma equipe de marketing digital monitora o tempo de permanéncia (em segundos) dos usuarios em uma landing page. Eles possuem um banco de dados com os tempos de acessos de varios usuarios em um dia.Desenvolva um algoritmo que receba como entrada a quantidade de pessoas que acessaram no dia e seus respectivos tempos, em segundos, a landing page.Ao final, exiba na tela quantas pessoas tiveram um tempo de permanéncia estritamente maior do que a média de tempo.

import promptSync from "prompt-sync";
import { countGreaterThen } from "./count-greater-then.js";

const prompt = promptSync();

const nStr = prompt("Digite a quantidade de pessoas: ");
const n = Number(nStr);

let times = [];
let sum = 0;

for (let i = 0; i < n; i++) {
    const timeStr = prompt("Digite o tempo da pessoa " + (i + 1) + ": ");
    const time = Number(timeStr);

    sum += time;
    times[i] = time; //times.push(time);
}

const average = sum / n;
const aboveAverageCount = countGreaterThen(average, times);

console.log("Quantidade de pessoas acima da média: " + aboveAverageCount);