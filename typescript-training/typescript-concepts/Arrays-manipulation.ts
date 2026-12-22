//creating an array

//storing the data within an array
let fruits:string[] = ["Apple","Banana","Orange",];
let prices:number[] = [10,20,30];
let fruitsWithPrices: (string|number)[]=["Apple",10,"Banana",20,"Orange",30];

//accessing data from array

console.log(fruitsWithPrices[1]);

//adding value to the array at the end

fruits.push("melon");
console.log(fruits);

//deleting the value from the array at the end

fruits.pop();
console.log(fruits);

//adding the value to the array at the beginning

fruits.unshift("musk");
console.log(fruits);

// to delete the value from the beginning
fruits.shift();
console.log(fruits);


// to add or delete the value at the middle of the array

fruits.splice(1,2,"aa","bb","cc");
console.log(fruits);
fruits.splice(0,0,"cc","dd");
console.log(fruits);


// to get the index of the specific value

console.log(fruits.indexOf("Apple"));
console.log(fruits.indexOf("mm"));
console.log(fruits.indexOf("hh"));

// to create a new array by extracting a part from the existing array
console.log(fruits.slice(1,3));

//merge two different array and create a new array

let veggies:string[]= ["tomato","cucumber"];
let fruitsAndVegiies = fruits.concat(veggies);
console.log(fruitsAndVegiies);

//reverse the values storted in the array
fruits.reverse();
console.log(fruits);

// sort the values stored inside the array
let sortedvalues = fruits.sort();
console.log(sortedvalues);


//descending value
let reversedvalues = sortedvalues.reverse();
console.log(reversedvalues);
