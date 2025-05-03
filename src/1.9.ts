{
  type Student = {
    name: string;
    age: number;
    contactNo?: string;
    isMarried: boolean;
    city: string;
  };

  const student1: Student = {
    name: "Hamim",
    age: 20,
    contactNo: "01700000000",
    isMarried: false,
    city: "Dhaka",
  };
  const student2: Student = {
    name: "Asraful",
    age: 30,
    isMarried: true,
    city: "Rajshahi",
  };
  const student3: Student = {
    name: "Rakib",
    age: 40,
    isMarried: true,
    city: "Rajshahi",
  };
  console.log(student1, student2, student3);

  type Name = string;

  // const Nam: Name = "Hamim"
  // console.log(nam)
  type Add = (n1: number, n2: number) => string;
  const sum: Add = (n1, n2) => {
    return `Total sum is ${n1 + n2}`;
  };
  console.log(typeof sum(10, 240));
}
