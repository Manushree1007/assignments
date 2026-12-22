// types of function

//1. Named function
//2. Anonymous function

// named function

function sum(a:number, b:number):number{
  return a+b;
}

//calling function
console.log(sum(10,20));

// anonymous function--> without function

//let add = (a:number, b:number):number{
//  return a+b;
//}

// arrow function

let add2= (c:number, d:number):number => c+d;

console.log(add2(1,1));