// storing the emp data in Map

const empData: Map<string, number[]> = new Map();
{
 empData.set("Alice Johnson",[75000,5,4.2]),
 empData.set("Bob Smith",[68000,3,3.8]);
 empData.set("Carol Davis",[82000,7,4.5]);
 empData.set("David Brown",[90000,10,2.5]);
 empData.set("Eva Green", [60000, 2,3.5]);
}

// to store the hike percentage, i am creating a empty map

const hikeMap: Map<string,number> = new Map();

// calculating hike for each employee

for( const key of empData.keys())
{
  const data = empData.get(key);
  const baseSalary = data[0];
  const experience =data[1];
  const rating = data[2];

  const hikePercentage = calculateHike(baseSalary,experience,rating);
  hikeMap.set(key, hikePercentage);
}

function calculateHike(baseSalary:number, experience:number, rating:number):number{
let variablePayPercentage=0;
let bonus=0;
let reward=0;

if(rating>=4){
  variablePayPercentage=15;
  bonus=1500;
}
else if(rating>=3){
  variablePayPercentage=10;
  bonus=1200;
}
else{
  variablePayPercentage=3;
  bonus=300;
}
if(rating>=5)
{
  reward=5000;
}

const hike = (baseSalary*variablePayPercentage)/100+bonus+reward;
const hikePercentage = (hike/baseSalary)*100;

return hikePercentage;

}
