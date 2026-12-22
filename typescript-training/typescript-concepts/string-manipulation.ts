//storing string inside a variable

let originalstring : string = " Username : Admin | Password : Admin123 ";
console.log(originalstring);


//method to calculate the total number of characters available in the string

let noOfCharacters = console.log(originalstring.length);

// to get the character available at the specific index
let charAtIndex5 = originalstring.charAt(5);
console.log(charAtIndex5);

// to reverse the original string
let reverseString = "";

for(let i=originalstring.length-1 ; i >=0; i--)
{
    reverseString += originalstring.charAt(i);
}
console.log(reverseString);


// to remove the unwanted spaces in the string
console.log(originalstring);
console.log(originalstring.trim());

// to remove all the spaces in the string
console.log(originalstring.replace(/ /g ,""));

//to remove all the alphabets in the string

console.log(originalstring.replace(/[a-zA-Z]/g, ""));

// to remove all the numbers
console.log(originalstring.replace(/[1-9]/g, ""));

// to remove all the special characters from the string

console.log(originalstring.replace(/[^0-9a-zA-Z]/g,""));

// to convert to lowercase and uppercase

console.log(originalstring.toLowerCase());
console.log(originalstring.toUpperCase());

// to get the part of a text from the string
console.log(originalstring.substring(1,6));

// to get the part of the string which is dynamic

let splittedString : string[] = originalstring.split(" ");
console.log(splittedString);
console.log(splittedString[1]);

// to compare two diff string values

console.log(originalstring.includes(" Admin"));
console.log(originalstring.startsWith("username"));
console.log(originalstring.endsWith("admin123"));

// to convert the other data type to string

let std:number = 123;
let ph:number = 5678;

let stdstring: string = String(std);
console.log(stdstring+ph);

// to convert string to other data types

let accBalance:string = "account balance is 99999.9";
accBalance= accBalance.replace(/[^0-9.]/g,"");
console.log(accBalance);
let newBalance = parseFloat(accBalance);

console.log(newBalance>=100);

