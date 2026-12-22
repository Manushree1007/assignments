class Parent1  {

  num1:number=124;
  num2:number=123;

  additionOfTwoNumbers(){
    console.log("value of number1 is:"+ this.num1);
    console.log("value of number2 is:"+ this.num2);
  }
}

class Parent2 {
num3:number=12345;

additionOfTwoNumbers(){

  console.log(this.num3);
}
}


