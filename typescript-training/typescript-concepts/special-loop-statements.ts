// special loop statements
//1. for of loop -- array

/*let fruits:(number|string)[] = ["Apple",100,"orange",50,"mango"];

//normal loop
for(let i=0; i<fruits.length; i++)
{
  console.log(fruits[i]);
}

//for of loop

for(let fru of fruits){
  console.log(fru);
}


// for in loop

interface empData{
  "id":number,
  "name":string,
  "address":{
    "zip":number
  }
}

let empDetails:empData={
  "id": 123,
"name": "manu",
"address":{
  "zip":12345
}
}

for(let emp in empDetails){
  console.log(emp);
 // console.log(empDetails[emp]);
 console.log(empDetails[emp as keyof empData]);
}


// do while loop

let i=0;
do{
//  console.log(i);
  i++;
}
while(i>0);
*/

//jumping statement


for(let i=1; i<=10; i++)
{
  if(i>=5 && i<=8){
 //   break;
 continue;
 }
 console.log(i);
}