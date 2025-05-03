{
  //Union typr

  // type FrontendDeveloper = {
  //   desiganation1: "Frontend Developer"| "Junior Developer";
  //   skill: string[];
  //   experience: number;
  // };

  // type BackendDeveloper = {
  //   desiganation2: "Backend Developer"| "Full Stack Developer";
  //   skill: string[];
  //   experience: number;
  // };

  // type Developer = FrontendDeveloper | BackendDeveloper;

  // const developer: Developer = {
  //     desiganation1: "Junior Developer",
  //     skill: ["HTML", "CSS", "JS"],
  //     experience: 2
  // }
  //     console.log(developer)

  //Intersection type
  type FrontendDeveloper = {
    desiganation1: "Frontend Developer" | "Junior Developer";
    skill: string[];
    experience1?: "1 Years";
  };

  type BackendDeveloper = {
    desiganation2: "Backend Developer" | "Full Stack Developer";
    skill: string[];
    experience2?: "2 Years";
  };
  type FullStackDeveloper = FrontendDeveloper & BackendDeveloper;

  const fullStackDeveloper: FullStackDeveloper = {
    skill: ["HTML", "CSS", "JS", "REACT", "NODE"],
    desiganation1: "Frontend Developer",
      desiganation2: "Backend Developer",
    experience1: "1 Years",
  };
    console.log(fullStackDeveloper)
}
