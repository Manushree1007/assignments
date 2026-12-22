// encapsulation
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
     public getAge():number{
      return this.age;
     }

     public setAge(age:number):void{
this.age=age;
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
    console.log(`name is ${obj.getAge()}`);
   console.log(obj.printData());
   obj.setAge(30);
  }
}