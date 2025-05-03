"use strict";
var _a, _b;
{
    // Ternaray operator
    let age = 12;
    const isAdult = age >= 18 ? "Adult" : "Minor";
    console.log({ isAdult });
    //nulish coalescing operator
    let name = undefined;
    let isAuthenticated = name !== null && name !== void 0 ? name : "Guest";
    console.log({ isAuthenticated });
    const user = {
        name: "Hamim",
        age: 20,
        address: {
            city: "Dhaka",
            country: "Bangladesh",
        },
    };
    console.log({ "Riad": (_b = (_a = user === null || user === void 0 ? void 0 : user.address) === null || _a === void 0 ? void 0 : _a.road) !== null && _b !== void 0 ? _b : "No Road" });
}
