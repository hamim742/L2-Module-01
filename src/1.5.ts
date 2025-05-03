//Reffarance Objects 

const userData: {
    firstName: string;
    lastName?: string;
   readonly age: number;
    isMarried: boolean
    city:"Dhaka"
} = {
    firstName: "Hamim",
    age: 20,
    isMarried: false,
    city: "Dhaka",
    
}
userData.firstName = "Asraful"
console.log(userData)