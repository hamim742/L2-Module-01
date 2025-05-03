"use strict";
{
    const user = {
        name: {
            firstName: "Kabul",
            lastName: "Babul",
        },
        age: 89,
        isMarried: true,
        contactNo: "01700000000",
        city: "Dhaka",
        country: "Bangladesh",
    };
    const { name: { lastName }, age, isMarried, contactNo, city, country, } = user;
    console.log(lastName, age, isMarried, contactNo, city, country);
    const friends = ["Hamim", "Mithu", "Rakib", "Yuhin", "Rohan", "Sakib", "Asraful"];
    const [, , f1, , f2, ...fAll] = friends;
    console.log(f1, f2, fAll);
}
