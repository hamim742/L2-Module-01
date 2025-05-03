"use strict";
{
    // nullble operator
    const userName = (name) => {
        if (name) {
            console.log(name);
        }
        else {
            console.log("No Name");
        }
    };
    userName(null);
    //unkown operator
    const userInfo = (vale) => {
        if (typeof vale === "string") {
            console.log(vale);
        }
        else if (typeof vale === "number") {
            console.log(vale);
        }
        else {
            console.log("No Info");
        }
    };
    userInfo(null);
    //never operator
    const error = (message) => {
        throw new Error(message);
    };
    error("ki re baba");
}
