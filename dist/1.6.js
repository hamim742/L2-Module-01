"use strict";
//Normal Function
function add(a, b) {
    return a + b;
}
function add2(a, b) {
    return `Total sum is ${a + b}`;
}
console.log(typeof add(140, 20));
console.log(typeof add2(140, 20));
//Arrow Function
const add3 = (a, b) => `Total sum is ${a + b}`;
console.log(add3(140, 320));
let add4 = (a, b) => a + b;
console.log(add4(140, 320));
//Array Squre
const numbersArray = [10, 20, 30, 5, 4, 34, 45];
const newArray = numbersArray.map((n) => n * n);
console.log(numbersArray, newArray);
