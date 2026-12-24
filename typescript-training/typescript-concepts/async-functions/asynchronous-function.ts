// asynchronous function

// problem: generate a random number which should be greater than 0.5

// normal function

/*function randomNumber1():number{
return Math.random();
}

//calling function

const generateRandomNumber= randomNumber();
console.log(`randome number generated is: ${generateRandomNumber}`);


if(generateRandomNumber>0.5){
  console.log(" the number generated is greater than 0.5");
}
else{
  console.log("the number generate is less than 0.5");
}
*/
// asynchronous function with promises

/*async function generateRandomNumberAsync(): Promise<number>{
  return new Promise((resolve, reject) =>{
    setTimeout(() =>{
const randomNumber = Math.random();
if(randomNumber>0.5){
  resolve(randomNumber);
}
else{
  reject(new Error(`Random number generated is less than 0.5: ${randomNumber}`));
}
    },5000);
  })
}



//calling function

let random = await generateRandomNumberAsync();
console.log(random); 
*/






// asynchronous function practice

async function generateRandomNumber():Promise<number> {
  return new Promise((resolve, reject) =>{
    setTimeout(() =>{
      const randomNumber = Math.random();
      if(randomNumber>0.5){
       resolve(randomNumber);
      }
      else{
        reject(new Error(`The number printed is less than 0.5: ${randomNumber}`));
      }
    },10000);
    }
  )
  }

  //calling function

  let random = await generateRandomNumber();
console.log(random);
  



async function practiceAsync():Promise<number> {
  return new Promise((resolve, reject) => {
    setTimeout(() =>{
      let randomNumber2:number=Math.random();
      if(randomNumber2>0.5){
        resolve(randomNumber2);
      }
      else
      {
        reject( new Error("number is less than 0.5"));
      }
    }, 5000);
  })
  
}

let digit = await practiceAsync();
console.log(digit);





