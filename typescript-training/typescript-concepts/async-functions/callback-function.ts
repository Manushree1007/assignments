// callback function
console.log("execution started");
console.log("step1");
console.log("step2");
setTimeout(() =>{
console.log(sumOfNumber(1000000000));
}, 5000);
console.log("step3");
console.log("step4");
console.log("execution ended");









// function to get the sum


function sumOfNumber(n:number):number{
  let sum:number=0;
for(let i=1; i<=n; i++){
  sum+=i;

}
 return sum;
}