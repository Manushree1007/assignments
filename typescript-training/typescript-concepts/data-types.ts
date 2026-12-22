//primitive data types

//1. number
let num1:number = 10;
console.log(num1);


let name:string = "Manu";
console.log(name);

let result:boolean = 10>5;
console.log(result);

let un:undefined;
console.log(un);

let nullvalue:null=null;
console.log(nullvalue);

// union (|)

let empdata:String|boolean|number;
empdata = 10;
empdata=true;


//any
let empdataa: any;
empdata=10;
empdata="manu";
empdata=false;

//object

interface empInfo {
  "id": number,
  "name":string,
  "visa": boolean,
  "address":{
    "city":string,
    "zipcode":number
  }
}

let empData:empInfo={
  "id":123,
  "name":"Manu",
  "visa":true,
  "address":{
    "city":"Mysore",
    "zipcode":123
  }
};

//console.log(empData.address);
console.log(empData["name"]);
console.log(empData);


//array

let fruits:string[] = ["Apple","Orange","watermelon"];
let prices:number[] = [10,20,30];
let fruitsWithPrices: (string|number)[] = ["Apple",100,"Orange",20,"watermelon",30];

console.log(fruitsWithPrices[0]);

// function

function browserLaunch(browser:string, url:string):void{
  console.log(`launching ${browser}`);
  console.log(`enter ther ${url}`);
}

function getAccountBalance():number{
  console.log("get account balance");
  let accountBalance:number = 100;
  return accountBalance;
}


// set

let empDataset: Set<number>= new Set()
{
  empDataset.add(123);
empDataset.add(1234);
empDataset.add(12345);
}

console.log(empDataset);


//Map

let empDataMap: Map<string,  number|string|boolean> = new Map();
{
empDataMap.set("id",1);
empDataMap.set("name","Manu");
}

console.log(empDataMap);



//Tuple

//normal array
let empDataArray:(string|number|boolean)[] = ["Manu",20,true,"anu"];
