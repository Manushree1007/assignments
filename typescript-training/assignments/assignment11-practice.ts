// practicing assignment 11

let n:number=5;

let pattern:string="";

// to print the line
for(let i=1; i<=n; i++){
let pattern:string="";

// to print the spaces
for(let j:number=n; j>i; j--){
  pattern+=" ";
}
  // to print the numbers
  for(let j:number=1; j<=i; j++){
    pattern+=j+" ";
  }
  console.log(pattern);
}

// to print the below numbers

for(let i=n; i>=1; i--){
let pattern:string="";

// to print the spaces
for(let j:number=n; j>i; j--){
  pattern+=" ";
}
  // to print the numbers
  for(let j:number=1; j<=i; j++){
    pattern+=j+" ";
  }
  console.log(pattern);
}


