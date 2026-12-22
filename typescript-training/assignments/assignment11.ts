// prin the numbers in diamond shaped pyramid of numbers

let lines:number=5;

// to print the number of lines
for(let i:number=0; i<=lines; i++){

  let pattern:string="";

  // to print the numbers
  for(let j:number=i; j<=i; j++){
    pattern=pattern+j+"";
  
  }
console.log(pattern);

}