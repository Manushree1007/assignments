class Parent1{

  num1:number=124;
  num2:number=123;

  additionOfTwoNumbers(){
    console.log("value of number1 is:"+ this.num1);
    console.log("value of number2 is:"+ this.num2);
  }
}


class Child1 extends Parent1{
  num3:number=11;

  additionOfTwoNumbers(){
    console.log(this.num1);
    console.log(this.num3);
  }
}

class Child2 extends Parent1{
  num4:number=1234567;

  additionOfTwoNumbers(): void {
    console.log(this.num1);
    console.log(this.num4);
  }
}