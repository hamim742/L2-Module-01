{
  // Ternaray operator

  let age: number = 12;

  const isAdult = age >= 18 ? "Adult" : "Minor";
  console.log({ isAdult });

  //nulish coalescing operator
  let name = undefined;
  let isAuthenticated = name ?? "Guest";
  console.log({ isAuthenticated });

  //Optional Changing

  type User = {
    name: string;
    age: number;
    address: {
      city: string;
      country: string;
      road?: string;
    };
  };

  const user: User = {
    name: "Hamim",
    age: 20,
    address: {
      city: "Dhaka",
      country: "Bangladesh",
    },
  };
  console.log({"Riad":user?.address?.road??"No Road"});
}
