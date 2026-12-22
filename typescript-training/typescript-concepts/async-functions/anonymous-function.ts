// anonymous function

function calculator(y:(z:number) =>number):void{
  console.log(y(5));
}

calculator(
function(z:number):number{
return z*z;
});
