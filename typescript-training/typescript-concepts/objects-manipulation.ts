

//object

interface empData{
  "name":string,
  "id"?:number,
  "age":number,
  "salary"?:number
  "address":{
    "zip":number
  }
}

let empDetails:empData ={
  "name":"Manushree",
  "id":1234,
  "age":27,
  "address":{
    "zip":571121
  }

}

//access the data from object

console.log(empDetails.address.zip);
console.log(empDetails.name);
console.log(empDetails["address"]["zip"]);
console.log(empDetails["id"]);

//adding additional properties to the existing object

empDetails.salary=1000;
console.log(empDetails);


//updating the existing property in object
empDetails.name="Anu";
console.log(empDetails["name"]);


// deleting a property in object

delete empDetails.id;
console.log(empDetails);

//adding 
empDetails.id=123;
console.log(empDetails);


// verifying the whether the value is there in the object or not

console.log("id" in empDetails);
console.log("zip" in empDetails.address);


//get all the keys from the object
console.log(Object.keys(empDetails));
console.log(Object.keys(empDetails.address));

//get all the values in the object
console.log(Object.values(empDetails));

//get all the key value pair from the object

console.log(Object.entries(empDetails));

//iterate all the keys and values in object using for in loop

for(let empDatafor in empDetails){
  console.log(`${empDatafor}: ${empDetails[empDatafor as keyof empData]}`);
}

//to verify the datatype of a property in the object

console.log(typeof empDetails.age);
console.log(typeof empDetails.address);

//merging two different objects together


interface studentDetails{
  "studentName":string,
  "studentAge": number
}

let studentDetailsObject={
  "studentName":"Manushree",
  "staudent age":30
}

let mergedObject = { ...empDetails , ...studentDetailsObject};
console.log(mergedObject);




