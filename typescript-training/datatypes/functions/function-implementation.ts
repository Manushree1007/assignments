// functions implementation

// 1. function without parameter & return type

function empDetails():void{
  console.log("print empdetails");
}

//calling function

empDetails();


//2. function with parameter but no return type

function empDetails2(name:string, age:number):void{
  console.log(`name of employee is ${name} & employee age is ${age}`);
}

//calling function
empDetails2("Manu",27);

//3. function with no parameter and with reutn type

function empDetails3():number{
  console.log("getting only account balance")
  let accBalance2:number=100;
  return accBalance2;
}

//calling function

console.log(`account balance is ${empDetails3()}`)

//4. function with parameter and return type

function empDetails4(name:string, phno:number):number{
  console.log(`employee name is ${name} and employee phone number is ${phno}`);
  let accountBalance3:number=200;
  return accountBalance3;

}

//calling function

console.log(`account balance of employee3 is ${empDetails4("Anu", 30)}`);


// function with optional parameter
//function empDetails5(name:string, cont:number,visaStatus?:true):number{
//  console.log(`employee name is ${name} and employee contact number is ${cont}`);
//  let empSalary=5000;
//  return empSalary;
//}

//calling functions

//console.log(`employee salary is: ${empDetails5("Manu",83174)}`);


// function with default parameter

function empDetails6(name:string, cont:number,visaStatus=true):number{
  console.log(`employee name is ${name}`);
  console.log(`employee contact number is ${cont}`);
  console.log(`visastatus is ${visaStatus}`);
  let empSalary=5000;
  return empSalary;
}

//calling functions

console.log(`employee salary is: ${empDetails6("Manu",831)}`);


// function with rest parameters

function unlimitedParameters(...n:number[]):number{
  let sum=0;
  for(let key of n){
    sum+=key;
  }
return sum;
}

//calling function
console.log(`sum value is ${unlimitedParameters(1,2,3)}`);