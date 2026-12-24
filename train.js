/*=================== MITASK - N ============================
Topshiriq sharti:
Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, 
orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.
MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false; */

// Masalaning yechimi:
function palindromCheck(text) {
  // So'zni teskari aylantiramiz / Reverse the word
  const reversed = text.split("").reverse().join("");

  // Asl so'z bilan solishtiramiz / Compare with the original
  return text === reversed;
}

console.log(palindromCheck("dad")); // true
console.log(palindromCheck("son")); // false
/*=================== MITASK - M ============================
Topshiriq sharti:
Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin 
va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
 hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

// Masalaning yechimi:
// function getSquareNumbers(arr) {
//   return arr.map((num) => ({ number: num, square: num * num }));
// }

// console.log(getSquareNumbers([1, 2, 3]));
// console.log(getSquareNumbers([2, 4, 4]));
// console.log(getSquareNumbers([6, 12, 18]));

/*
=================== MITASK - L ============================
Topshiriq sharti:

Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va 
sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil !gnidoc";
*/

// Masalaning yechimi:

// function reverseSentence(str) {
//   return str
//     .split(" ")
//     .map((word) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("we like coding!"));
// console.log(reverseSentence("21ATIM"));
// console.log(reverseSentence("Hello world"));

//ikkinchi uslub (MEETINGda qilindi)
// const reverseSentence = (string) =>
//   string.split("").reverse().join("").split(" ").reverse().join(" ");
// console.log(reverseSentence("we like coding!"));
