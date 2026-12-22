// practising coding

   
/*	Create variables for employee name, age, salary and employment status. Print all details.	Manu, 30, 45000, true	Print all employee details
2	Calculate the total and average of three numbers.	10, 20, 30	Total: 60, Average: 20
3	Convert temperature from Celsius to Fahrenheit.	30°C	86°F
4	Calculate the area of a rectangle.	Length: 10, Width: 5	50
5	Swap two numbers without using a third variable.	A: 10, B: 20	A: 20, B: 10
6	Calculate an employee's annual salary from monthly salary.	₹45,000	₹5,40,000 */


let employeeName:string = "Manu";
let employeeAge:number=27;
let empSalary:number = 1000;
let empStatus:boolean=true;

console.log(employeeName);
console.log(empSalary);
console.log(employeeAge);
console.log(empStatus);

let num1:number=10;
let num2:number=20;
let num3:number=30;

let total= num1+num2+num3;
let average=total/3;

console.log(total);
console.log(average);


//reverse a string

//input = "Playwright"

let word:string="Playwright";
let alphabets:string[]= word.split("");

let reversedstring:string="";
for(let i=alphabets.length-1; i>0; i--){
  reversedstring+=alphabets[i];
}
console.log(reversedstring);

// check whether a string is palindrome

let palindromeword:string="madam";


let reversedstatement="";

for(let i=palindromeword.length-1; i>=0;i--){
  reversedstatement+=palindromeword[i];
}
console.log(reversedstatement);


if(reversedstatement=== palindromeword){
  console.log("reversed statement is a palindrome")
}
else{
  console.log("reversed statement is not a palindrome");
}


// factorial of the number

let factorialnumber:number=5;

let number:number=1;

for(let i=1; i<=factorialnumber;i++){
  number*=i;
}
console.log(number);


let primenumber:number=7;
let isprime:boolean=true;

if(primenumber<=1){
  isprime=false;
}
else{
for(let i=2; i<primenumber; i++){
  if(number%i=== 0){
    isprime= true;
    break;
  }
}
}

console.log(`${primenumber} is a primenumber`);


// to find the largest number

let n1:number=10;
let n2:number=25;
let n3:number=15;

let largestnumber:number=n1;

if(n2>largestnumber){
  largestnumber=n2;
}
if(n3>largestnumber){
  largestnumber=n3;
}

  console.log("largest number is:"+ largestnumber);

  //count the vowels in the string

  let vowelsword:string="Automation";

  let count:number=0;

  for(let i=0; i<=vowelsword.length; i++){
    let char = vowelsword[i]?.toLowerCase();

    if(
      char === "a" || char ==="e" || char==="i" || char==="o"|| char==="u"
    )
    {
      count++;
    }
  
  }

   console.log(count);


   // count the occurence of each character

   let occurence:string = "banana";

let char:{[key:string]:number}={};

for(let key of occurence){
  if(char[key]){
    char[key]++;
  }
  else{
    char[key]=1;
  }
}

console.log(char);

// find the first non repeating character
 let input:string="swiss"

let char1:{[key:string]:number}={

};

for(let key of input){
char1[key] =(char1[key] || 0)+1;
}

for(let key of input){
if(char1[key]===1){
  console.log(key)
  break;
}
}

// print all the characters that appear more than once in a string

let input2:string ="programming";

let char2:{[key:string]:number}={};

for(let key of input2){
  char2[key]= (char2[key] || 0)+1;
}
//for(let key of char2){
  //if(char2[key]>1){
   // console.log(key);
//  }
  
//}

//arrays
// find the largest number in the array

let input3:number[]=[10,45,23,89,12];


