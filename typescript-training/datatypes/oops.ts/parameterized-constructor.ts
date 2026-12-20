// parameterized constructor

class EmpDatas{

  empID:number=0;

  constructor(id:number) {
    this.empID=id;
    
  }

  student1(name:string){
    console.log("student id is:"+ this.empID);
  console.log("student name is:" + name );
  }

  student2(project:string){
    console.log("student empID is:"+this.empID);
    console.log("student project is:"+ project);
  }
}

let obj = new EmpDatas(123);

obj.student1("Manu");
obj.student2("projects");