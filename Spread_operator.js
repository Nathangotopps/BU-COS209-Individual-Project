//A spread operator allows an iterable, such as an array or object, to be expanded into its individual elements.
//  This is useful for copying, merging, and passing data.

//The spread operator provides a concise syntax for common operations on arrays and objects
//They can be used to
//1) Combine arrays: Two or more arrays can be merged into one.

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // Result: [1, 2, 3, 4, 5, 6]

//2) Copying an array: It creates a shallow copy of an array.

const original = [1, 2, 3];
const copy = [...original];

//3) Passing elements to functions: The elements of an array can be passed as individual arguments to a function.

function sum(a, b, c) {
  return a + b + c;
}
const nums = [1, 2, 3];
const result = sum(...nums); // Result: 6