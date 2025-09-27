/*JavaScript modules are a feature that allows developers to organize code into reusable, self-contained units. 
They provide a mechanism for encapsulating code, managing dependencies, and controlling the scope of variables and functions.
This modular approach improves code organization, reusability, and maintainability, especially in larger applications.

Key Concepts of JavaScript Modules:
Encapsulation: Modules allow you to keep related code together within a single file, preventing global scope pollution and potential naming conflicts.
Exports: You explicitly define what parts of a module (functions, variables, classes) are made available for use by other modules.
This is done using the export keyword. */ 

    // myModule.js
     export const PI = 3.14159;
    export function sum(a, b) {
        return a + b;
    }
    export default class MyClass {
        // ...
    }
//Imports: Other modules can then import and use the exported functionality. This is done using the import keyword.

    // anotherModule.js
    import { PI, sum } from './myModule.js';
    import MyClass from './myModule.js'; // For default exports

    console.log(PI); // 3.14159
    console.log(sum(2, 3)); // 5
    const instance = new MyClass();

/*Dependencies: Modules clearly define their dependencies by explicitly importing what they need from other modules,
 making it easier to understand the relationships between different parts of your codebase.

Scope Management: Variables and functions declared within a module are local to that module unless explicitly exported, 
which helps prevent unintended side effects and promotes cleaner code.

How to Use JavaScript Modules:
Create a module file: Save your module code in a .js file.
Export functionality: Use export for named exports (e.g., export const PI) or export default for a single default export (e.g., export default class MyClass).
Import functionality: In other JavaScript files, use import to bring in the desired exports from your module.
HTML Integration: When using modules in a web browser, you need to include the type="module" attribute in your <script> tag:
Code*/

    <script type="module" src="anotherModule.js"></script>

    /*Benefits of Using Modules:
Code Organization: Breaks down large codebases into smaller, manageable, and logical units.

Reusability: Promotes the reuse of code across different parts of an application or even in different projects.

Maintainability: Makes code easier to understand, debug, and update.

Dependency Management: Clearer understanding of how different parts of your application rely on each other.

Reduced Global Scope Pollution: Prevents naming conflicts and unintended interactions between different parts of your code.*/