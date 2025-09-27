//A variable is a container that can atore data values
//There are three primary keywords used to declare variables in JavaScript:
/*let: 
let declares a block-scoped local variable.
This means the variable is only accessible within the code block where it is declared.
Variables declared with let can be reassigned to a new value later in the code.

*/
    let message = "Hello";
    message = "World"; // Reassigning the value
    console.log(message); // Output: World


/*const:
const declares a block-scoped constant variable.
This means the variable's value cannot be reassigned after its initial assignment.
It is important to initialize a const variable at the time of its declaration.
While the variable itself cannot be reassigned, if the value is an object or array,
 its properties or elements can still be modified.
 */
 const PI = 3.14158;
 console.log(PI);


/*var:
The original keyword for declaring variables in JavaScript, 
var declares a function-scoped or globally-scoped variable
This means it an be accessed from anywhere in the program.
*/

var x = 47;
console.log(x);