//A class in javascript is a template for a javascript object. It is NOT an object
//The keyword "class" is used to make a class and a method called constructor() is added. 

class Rectangle{
    constructor(height, width){
        this.height = height;  //this keyword refers to an object
        this.width = width;  
    }

    area() {
        return this.height * this.width;
    }
}

const rect1 = new Rectangle(10, 20) //The new keyword creates a new object that is the instance of the constructor or class'
//the this inside the constructor function is bound to this newly created object
console.log(rect1);
console.log("The area is " + rect1.area());