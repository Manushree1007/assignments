// interfaces

interface Test1{
  login():void;
  logout():void;
}

interface Test2{
  data1():void;
  data2():void;
}


class Test3 implements Test1, Test2{
  login(): void {
    console.log("login method");
  }
  logout(): void {
    console.log("logout method");
  }
  data1(): void {
    console.log("data1 method");
  }
  data2(): void {
    console.log("data 2 method");
  }
}

let obj= new Test3();
console.log(obj.data1());