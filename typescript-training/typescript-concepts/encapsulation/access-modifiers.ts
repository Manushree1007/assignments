// access modifiers

//public
//protected
//private


class Class1{
  private name:string ="Manu";
  public age:number=27;

  public printData(){
    console.log(`name is ${this.name}`);
     console.log(`name is ${this.age}`);
  }
     public getage():number{
      return this.age;
     }
  }


class Class2 extends Class1{
   printData(): void {
    console.log((`name is ${this.name}`));
  }

}

class Class3{
  
  printData2(){
    let obj = new Class1();
    console.log(`name is ${obj.getage()}`);
    obj.printData();
  }
}