"use strict";
{
    const student1 = {
        name: "Hamim",
        age: 20,
        contactNo: "01700000000",
        isMarried: false,
        city: "Dhaka",
    };
    const student2 = {
        name: "Asraful",
        age: 30,
        isMarried: true,
        city: "Rajshahi",
    };
    const student3 = {
        name: "Rakib",
        age: 40,
        isMarried: true,
        city: "Rajshahi",
    };
    console.log(student1, student2, student3);
    const sum = (n1, n2) => {
        return `Total sum is ${n1 + n2}`;
    };
    console.log(typeof sum(10, 240));
}
