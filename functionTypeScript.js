"use strict";
function greet() {
    console.log("Hello World");
}
greet();
function addition(a, b) {
    console.log(a + b);
}
addition(2, 3);
function subtraction(x, y) {
    return x - y;
}
console.log(subtraction(10, 3));
//never type
function throwError(message) {
    throw new Error(message);
}
throwError("Something went wrong");
