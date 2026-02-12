// 1
const str1 = "JavaScript";
console.log(str1.slice(4)); // Script

// 2  
const str2 = "report.pdf";
console.log(str2.startsWith("rep") && str2.endsWith(".pdf")); // true

// 3
const str3 = "I like cats";
console.log(str3.replace("cats", "dogs")); // I like dogs

// 4
const str4 = "apple,banana,orange,apple";
const words4 = str4.split(",");
const countApple = words4.filter(word => word === "apple").length;
console.log(countApple); // 2

// 5
const str5 = "My phone number is 12345 and my code is 67890";
const numbers5 = str5.split(" ").filter(word => !isNaN(word)).join(" ");
console.log(numbers5); // 12345 67890

// 6
const str6 = "Hello World From JS";
const words6 = str6.split(" ");
words6[0] = words6[0].toLowerCase();
console.log(words6.join(" ")); // hello World From JS

// 7
const str7 = "JavaScript is a cool language";
console.log(str7.replace("cool", "****")); // JavaScript is a **** language

// 8
const str8 = "user@example.com";
if (str8.includes("@") && str8.includes(".")) {
    console.log("Email valid");
} else {
    console.log("Invalid");
} // Email valid
