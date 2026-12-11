/*Semester Subject 1 Subject 2 Subject 3 Subject 4 Subject 5 Subject 6
Sem 1{
 Mathematics I =78,
Physics =85,
Chemistry =91,
Computer Programming=74,
Engineering Drawing=88,
Basic Electrical Eng =90
}

Sem 2 {
Mathematics II =82,
Mechanics = 77, 
Environmental Sci= 93,
Basic Electronics =69,
Engineering Physics=84,
Engineering Graphics =90
}


Sem 3 {
Data Structures=88,
Discrete Mathematics=81,
Digital Electronics=76,
Operating Systems=92,
Signals and Systems=85,
Object-Oriented Prog=78
}



Sem 4{
Algorithms=91,
ComputerNetworks=73,
Database Systems=89,
Microprocessors=80,
Communication Eng=76,
Software Engineering=87
}




Sem 5{
Probability &Stats=86,
Machine Learning=88,
Compiler Design=84,
Theory of Computation=95,
Embedded Systems=73,
Computer Graphics=90
}

*/


let semesters: [any] = [
  //sem1
  [
    ["Mathematics", 78],
    ["Physics", 85],,
    ["Chemistry", 91],,
    ["Computer Programming", 74],,
    ["Engineering Drawing", 88],
    ["Basic Electrical Eng", 90],  

  ],

  //sem2
  [
["MathematicsII", 82],
["Mechanics",  77], 
["Environmental Sci", 93],
["Basic Electronics" ,69],
["Engineering Physics",84],
["Engineering Graphics" , 90]
  ],

  //sem3

  [

  ["Data Structures",88],
["Discrete Mathematics",81],
["Digital Electronics",76],
["Operating Systems",92],
["Signals and Systems",85],
["Object-Oriented Prog",78]

  ],


  //sem4
  [
["Algorithms",91],
["ComputerNetworks",73],
["Database Systems",89],
["Microprocessors",80],
["Communication Eng",76],
["Software Engineering",87]
 ],

  //sem5
  [
["Probability &Stats",86],
["Machine Learning",88],
["Compiler Design",84],
["Theory of Computation",95],
["Embedded Systems",73],
["Computer Graphics",90]
  ]
];

console.log("semester subject 4 name is:", semesters[2][3][0]);
console.log("semester 3 subject 5 name is", semesters[2][4][0]);

console.log("semester 5 subject 3 is", semesters[4][2][1]);
console.log("semester 5 subject 6 marks is", semesters[4][5][1]);