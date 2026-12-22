// class

class studentData{

  //default constructor
  constructor(){

  }

  name:string="Manu";
  age:number=27;
  place:string="Banglore";
  salary:number=10000;  

  //methods
  employeeProject():string{
    let empProject:string="Maps";
    return empProject;
}
}

// accessing the data from the class -object

let obj =new studentData();

console.log(obj.age);
console.log(obj.employeeProject());

//constructor
