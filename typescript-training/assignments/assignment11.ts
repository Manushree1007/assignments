// prin the numbers in diamond shaped pyramid of numbers

let lines:number=5;

// to print the number of lines
for(let i:number=1; i<=lines; i++){

  let pattern:string="";

  // to print the spaces
  for(let j:number=lines; j>i; j--){
    pattern=pattern+" ";
  
  }

  // to print the numbers
  for(let j:number=1; j<=i;j++){
pattern+=j+" ";
  }
console.log(pattern);
}

for(let i:number=lines-1; i>=1; i--){

  let pattern:string="";

  // to print the spaces
  for(let j:number=lines; j>i; j--){
    pattern=pattern+" ";
  
  }

  // to print the numbers
  for(let j:number=1; j<=i;j++){
pattern+=j+" ";
  }
console.log(pattern);
}
