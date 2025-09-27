/*Destructuring involves extracting values from arrays or properties
from objects and assigning them to variables distinct variables using a concise syntax.*/

let a, b, rest;
[a, b] = [10, 20];

console.log(a);
// Expected output: 10

console.log(b);
// Expected output: 20

[a, b, ...rest] = [10, 20, 30, 40, 50];
//The ...rest parameter then collects all remaining elements (30, 40, 50) into a new array called rest
//the rest parameter allows for flexible handling of an indefinite number of remaining elements

console.log(rest);
// Expected output: Array [30, 40, 50]