//arithmetic operator - mathematical operations
// +
//-
//*
// /
// %
// ++
// --

console.log(10%3);

let a = 10;
let b= 20;

console.log(++a);
console.log(a++);
console.log (a);
console.log(b--);
console.log (b);
console.log (--b);


//Assignment operator

// =
// +=
// =-
// =*
// =/
// =%

let i=10;
console.log(i);

i+=5;
console.log(i);

i-=10;
console.log(i);

i*=10;
console.log(i); //50

i/=10;
console.log(i); //5

i%=5;
console.log(i); //0

let x = 10;
let y = "10";

let z = 10;

console.log (x==y);
console.log(x===y);

console.log(x===z);

console.log(x!=y);

console.log(x!==y);

//logical operator

let p = 10;
let q = 20;
let r = 30;

console.log( p<q && q>r );
console.log (p<q || q>r);

console.log( !(p<q && q>r));


//ternary operator

let age = 20;

let result = (age >= 18) ? "Eligible" : "Not Eligible";
 console.log(result);


 let xy = 34;

let passingmarks = (xy >= 35) ? "Pass" : "Fail" ;
console.log(passingmarks);
