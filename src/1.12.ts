{
  // nullble operator
  const userName = (name: string | null) => {
    if (name) {
      console.log(name);
    } else {
      console.log("No Name");
    }
  };

  userName(null);

  //unkown operator

  const userInfo = (vale: unknown) => {
    if (typeof vale === "string") {
      console.log(vale);
    } else if (typeof vale === "number") {
      console.log(vale);
    } else {
      console.log("No Info");
    }
  };
    userInfo(null);
    
    //never operator
    const error = (message: string): never => {
      throw new Error(message);
    };
    
    error("ki re baba");
}
