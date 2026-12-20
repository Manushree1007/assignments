// exception handling

// try catch exception

let input:any;

try{
  console.log(input.toUpperCase());
}
catch(error){
console.log(error);
console.log("practising try catch block exception handling");
}

console.log("exception handling executed");

// throw a custom exception

let age:number=12;

if(age<18){
  throw new Error("not suitable to vote");
}
else{
  console.log("can vote");
}