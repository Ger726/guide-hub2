// 1. Базовый срез
const str1 = "JavaScript";
console.log(str1.slice(4)); // "Script"

// 2. Проверка начала и конца
const str2 = "report.pdf";
console.log(str2.startsWith("rep") && str2.endsWith(".pdf")); // true

// 3. Замена в строке
const str3 = "I like cats";
console.log(str3.replace("cats", "dogs")); // "I like dogs"

// 4. Подсчёт слов
const str4 = "apple,banana,orange,apple";
const words4 = str4.split(",");
const countApple = words4.filter(word => word === "apple").length;
console.log(countApple); // 2

// 5. Фильтр по слову (числа)
const str5 = "My phone number is 12345 and my code is 67890";
const numbers5 = str5.split(" ").filter(word => !isNaN(word)).join(" ");
console.log(numbers5); // "12345 67890"

// 6. Первое слово в нижний регистр
const str6 = "Hello World From JS";
const words6 = str6.split(" ");
words6[0] = words6[0].toLowerCase();
console.log(words6.join(" ")); // "hello World From JS"

// 7. Цензура
const str7 = "JavaScript is a cool language";
console.log(str7.replace("cool", "****")); // "JavaScript is a **** language"

// 8. Проверка наличия подстроки
const str8 = "user@example.com";
if (str8.includes("@") && str8.includes(".")) {
    console.log("Email valid");
} else {
    console.log("Invalid");
} // "Email valid"

// 9. Аббревиатура
function getAbbreviation(str) {
    return str.split(" ").map(word => word[0].toUpperCase()).join("");
}
console.log(getAbbreviation("Java Script Object Notation")); // "JSON"

// 10. Самое длинное слово
const str10 = "I love learning JavaScript programming";
const words10 = str10.split(" ");
const longest = words10.reduce((a, b) => a.length > b.length ? a : b);
console.log(longest); // "JavaScript" или "programming"

// 11. Достать домен из email
const str11 = "user@example.com";
const domain = str11.split("@")[1];
console.log(domain); // "example.com"

// 12. Достать имя файла без расширения
const str12 = "archive.backup.zip";
const name12 = str12.slice(0, str12.lastIndexOf("."));
console.log(name12); // "archive.backup"

// 13. Заменить ВСЕ пробелы на подчёркивания
const str13 = "make this a slug line";
console.log(str13.replace(/ /g, "_")); // "make_this_a_slug_line"

// 14. Скрыть середину номера телефона
const str14 = "+7 (999) 123-45-67";
const cleaned = str14.replace(/\D/g, ""); // +79991234567
const masked = cleaned.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, "+7 (*** ) ***-$3-$4");
console.log(masked); // "+7 (*** ) ***-45-67"

// 15. Проверка, что строка — “.js” файл
const str15 = "main.test.js";
const extension = str15.slice(str15.lastIndexOf(".") + 1);
console.log(extension === "js" ? "JS file" : "Other"); // "JS file"

// 16. Удалить лишние пробелы
const str16 = " I love JS ";
console.log(str16.trim().replace(/\s+/g, " ")); // "I love JS"

// 17. Поменять местами части даты
const str17 = "2026-02-06";
const parts = str17.split("-");
console.log(`${parts[2]}.${parts[1]}.${parts[0]}`); // "06.02.2026"

// 18. Капитализация каждого слова
const str18 = "hELLo woRLD fRoM js";
const titleCase = str18.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
console.log(titleCase); // "Hello World From Js"

// 19. Найти слово после #
const str19 = "Read more #JavaScript today";
const hashIndex = str19.indexOf("#") + 1;
const wordAfterHash = str19.slice(hashIndex, str19.indexOf(" ", hashIndex));
console.log(wordAfterHash); // "JavaScript"

// 20. Заменить слово только если оно отдельное
const str20 = "cat scatter catapult cat";
const result20 = str20.replace(/\bcat\b/g, "dog");
console.log(result20); // "dog scatter catapult dog"
