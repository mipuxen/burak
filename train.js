/*
=================== MITASK - L ============================
Topshiriq sharti:

Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va 
sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil !gnidoc";
*/

// Masalaning yechimi:

function reverseSentence(str) {
  return str
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverseSentence("we like coding!"));
console.log(reverseSentence("21ATIM"));
console.log(reverseSentence("Hello world"));

//ikkinchi uslub (MEETINGda qilindi)
// const reverseSentence = (string) =>
//   string.split("").reverse().join("").split(" ").reverse().join(" ");
// console.log(reverseSentence("we like coding!"));
