
//loop statements

// for loop

for(let i=1; i<=10; i++)
{
  console.log("Manu");
}

//while loop

let j:number=1;

while(j>0)
{
  if(j>10)
  {
    break;
  }
  console.log("number is printed");
  j++;
}

// special loop statements
//1. for of loop -- array

let fruits:string[] = ["Apple","orange","mango"];

//normal loop
for(let i=0; i<fruits.length; i++)
{
  console.log(fruits[i]);
}