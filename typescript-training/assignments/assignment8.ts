const sentence: string = "Java programming is fun and challenging";

const words: string[] = sentence.split(" ");

let count: number = 0;

for (let i: number = 0; i < words.length; i++) {

    if (words[i]!.toLowerCase() === "java") {
        console.log("Java word is present at index: " + i);
        count++;
    }
}

console.log("Total number of Java words: " + count);