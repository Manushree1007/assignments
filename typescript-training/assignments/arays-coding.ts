//array
// to find the largest nbumber
 let input:number[] = [10,45,23,89,12];

 let largestnumber1:number=input[0];

 for(let key of input){
  if(key> largestnumber1){
    largestnumber1=key;
  }
 }

 console.log(largestnumber1);


 // find the second largest number

 let input2:number[]=[10,50,30,50,20]

 let largest = -Infinity;
 let secondlargest = -Infinity;

 for(let key of input2){
  if(key> largest){
    secondlargest=largest;
  largest=key;
  }
  else if(key>secondlargest && key !== largest){
    secondlargest=key;
  }
 }

 if(secondlargest === -Infinity){
  console.log("no largest number");
 }
 else{
  console.log("second largest number is:"+ secondlargest );
 }


 // find the smallest number in the array
  let input4:number[]=[45,12,78,5,34];

  let smallestnumber:number=input4[0];

  for(let key of input4){
    if(key<smallestnumber){
      smallestnumber=key;
    }
  }
  console.log(smallestnumber);

  // remove duplicates from an array

  let input5:number[]=[1,2,2,3,4,4,5]

  // expected:[1,2,3,4,5]

  let newarray:number[]=[];

  for(let key of input5){
    if(!newarray.includes(key)){
      newarray.push(key);
    }
  }
  console.log(newarray);

  // sum of array elements

  let input6:number[]=[10,20,30,40];

  let sum:number=0;

  for(let key of input6){
    sum+=key;
  }
  console.log(sum);


  // separate even and odd number
  let input7:number[]=[1,2,3,4,5,6]
  let evenarray:number[]=[];
  let oddarray:number[]=[];

  for(let key of input7){
    if(key%2 === 0){
      evenarray.push(key);
    }
    else{
      oddarray.push(key);
    }
  }

  console.log(evenarray);
  console.log(oddarray);



  // reverse an array

  let input8:number[]=[10,20,30,40];

  let reversedarray:number[]=[];

  for(let i=input8.length-1; i>=0; i--){
    reversedarray.push(input8[i]);
  }

  console.log(reversedarray);

  // find the missing number in the array

  let input9:number[]=[1,2,4,5];


  //sorting of array

  let givenarray:number[]=[5,2,8,1,3];
 

  for(let i=0;i<givenarray.length;i++){
    for(let j=0; j<givenarray.length-i-1; j++){
      if(givenarray[j]>givenarray[j+1]){
        let sortedarray=givenarray[j];

        givenarray[j]=givenarray[j+1];
        givenarray[j+1]=sortedarray;
      }
    }
  }

  console.log(givenarray);