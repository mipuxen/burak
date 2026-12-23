/*=================== MITASK - M ============================
Topshiriq sharti:
Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin 
va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
 hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

// Masalaning yechimi:
function getSquareNumbers(arr) {
  return arr.map((num) => ({ number: num, square: num * num }));
}

console.log(getSquareNumbers([1, 2, 3]));
console.log(getSquareNumbers([2, 4, 4]));
console.log(getSquareNumbers([6, 12, 18]));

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
