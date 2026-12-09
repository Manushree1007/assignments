//declartion variable = data;

//primitive data type - immutable

//non primitive data type mutable


let a = 10;
a+10;

console.log(a); //immutable

let empData = {
  "name" : "Manu",
   "Age" : 27
  }

  console.log(empData);

empData.Age = 30;
empData.empID = 1;
console.log(empData);

//primitive data types

// number:

let num1 = 10;
let num2 = 20.1;

console.log(num1);

console.log(typeof num1);

//String

let firstName = "Manu";
let lastName = 'shree';

console.log(firstName);
console.log(typeof firstName);

//backticks is used to store the dynamic string

console.log(`My name is ${firstName} and last name is ${lastName}`);

//boolean

let result = 10>5;

console.log(result);
console.log(typeof result);

//undefined
let m;
console.log(m);

//null
let empsalary = 1000;
empsalary = null;
console.log(empsalary);

//symbol

let country = Symbol();

let empDatabase={
  "product":"laptop",
  "id":"hsb123",
  [country]:"India"
}
console.log(empDatabase);
//Non primitive data type

//Object

let name = "Manushree";
let age = 27;
let place = "Mysore";
let job = "engineer";
let favColor ="blue";

let myDetails = {
  "name":"Manushree",
  "age":27,
  "place":"Mysore",
  "job":"Engineer",
  "favColor": "Blue"
}

console.log(myDetails.name);
console.log(myDetails.age);

//Array

let names = ["Manu", "Anu", "Sanu"];
let Agenumber = [20, 22, 24];

let namesAndAgenumber = ["Manu", 20 , "Anu", 22, "Sanu", 24];

console.log(namesAndAgenumber[2][0]);

console.log(namesAndAgenumber[3]);

let naa = [["Manu",20], ["Anu",22], ["Sanu",24]];
console.log(naa[0][0]);




