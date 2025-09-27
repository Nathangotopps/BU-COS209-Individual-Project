//Ternary operators provides a shorter way to write conditional expressions
/*What we would do normally 
age = 9
if (age >=18){
    console.log("You can vote!")
    
} else {
    console.log("You cannot vote!")
} */

//USING A TERNARY OPERATOR,  
age = 0
const votable = age >=18 ? "Can Vote" : "Cannot"
console.log(votable)

//ANOTHER EXAMPLE

let age = 20;
let message = (age >= 18) ? "You are an adult." : "You are a minor.";
console.log(message); // Output: You are an adult.