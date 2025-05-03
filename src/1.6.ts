//Normal Function

function add(a: number, b: number): number {
  return a + b;
}

function add2(a: number, b: number): string {
  return `Total sum is ${a + b}`;
}

console.log(typeof add(140, 20));
console.log(typeof add2(140, 20));

//Arrow Function
const add3 = (a: number, b: number): string => `Total sum is ${a + b}`;
console.log(add3(140, 320));

let add4 = (a: number, b: number): number => a + b;
console.log(add4(140, 320));

//Array Squre
const numbersArray: number[] = [10, 20, 30, 5, 4, 34, 45];

const newArray: number[] = numbersArray.map((n: number): number => n * n);
console.log(numbersArray,newArray)