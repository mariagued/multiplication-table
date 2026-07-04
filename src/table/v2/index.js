import prompSync from "prompt-sync";
import {printMultiplicationTable} from "./multiplication-table.js";

const prompt = prompSync();

const nStr = prompt("Enter a number: ");
const n = Number(nStr);

printMultiplicationTable(n);