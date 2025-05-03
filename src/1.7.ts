{
  const nam1: string[] = ["Hamim", "Mithu", "Rakib"];
  const nam2: string[] = ["Asraful", "Tomali", "Sakib"];

  const namList = nam1.push(...nam2);
  console.log(namList);

  const user1 = {
    name: "Hamim",
    age: 20,
    isMarried: false,
    city: "Dhaka",
  };
  const user2 = {
    name1: "Asraful",
    age1: 30,
    isMarried1: true,
    city1: "Rajshahi",
  };

  const userList = {
    ...user1,
    ...user2,
  };

  console.log(userList);

  const someFriends = (...friends: string[]) => {
    friends.forEach((f: string) => {
      console.log(f);
    });
  };
  someFriends("Rakib", "Mithu", "Asraful", "Sakib","Yuhin","Rohan");
}
