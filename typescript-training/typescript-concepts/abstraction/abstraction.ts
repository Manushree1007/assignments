// abstraction

abstract class Test1{

 abstract login():void;

  logout():void{
    console.log("logout method");

  }
}

// extending using extends keyword and implementing the method

class Test2 extends Test1{
login(): void {
  console.log("login method");
}

}


//extending the abstract class but without implementing the method, then use abstract keyword to the class

abstract class Test3 extends Test1{

  abstract login(): void;
  logout(): void {
    
  }
}