//polymorphism

class Test1{
  public login(url:string){
    console.log("login method google")
  }
}

class Test2 extends Test1{

  public login(url:string){
console.log("login method chrome");
  }

  public test3():void{
    this.login("chrome");
  }

  public test4():void{
    super.login("google");
    
  }
}


let obj = new Test2;
console.log(obj.test4());