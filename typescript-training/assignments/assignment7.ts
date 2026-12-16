const sentence: string = "Java programming is fun and challenging";

const words: string[] = sentence.split(" ");

console.log(words);


// Count the words
console.log("Total words in the sentence are " + words.length);

// Print sentence in reverse order of words
let reverseSentence: string = "";

for(let i= words.length -1; i>=0; i--){
  reverseSentence+= words[i]+ " ";
}
console.log(reverseSentence.trim());

// to make the first letter to uppercase

let upperCaseSentence:string="";

for(let word of words){
  upperCaseSentence+= word.substring(0,1).toUpperCase() + word.substring(1)+" ";
}
console.log(upperCaseSentence);