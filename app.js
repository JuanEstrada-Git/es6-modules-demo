import subtract, { add, multiply } from "./math.js";

const result = add(5,3);
console.log("Result:", result);

document.getElementById("output").textContent = result;

console.log("Add:", add(2, 3));
console.log("Multiply:", multiply(4, 5));
console.log("Subtract:", subtract(10, 7));