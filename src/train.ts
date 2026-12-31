console.log(
  "======== Yangi yilingiz bilan, JUSTIN bu yil yangi kelajak quramiz. Ishga kiraman Insha`Allah! (2027.08) =========\n",
);
console.log("======== train.ts is running MITASK Q =========\n");

/*Topshiriq sharti:
Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
*/

// Masalaning yechimi:
function hasProperty(obj: Record<string, unknown>, key: string): boolean {
  return Object.keys(obj).includes(key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // true
console.log(hasProperty({ name: "BMW", model: "M3" }, "year")); //false

/* IZOH:
1. obj: Record<string, unknown> => 1-parametr: key'lari string, value'lari istalgan type bo'lgan object
2. key: string => 2-parametr: objectdan qidiriladigan property nomi
3. : boolean => function faqat true yoki false qaytaradi
4. Object.keys(obj) => objectning property nomlarini array qilib beradi: ["name", "model"]
5. .includes(key) => shu array ichida key bor bo'lsa true, yo'q bo'lsa false
6. 1-console.log => true, chunki "model" property bor
7. 2-console.log => false, chunki "year" property yo'q
*/

// console.log("======== MITASK P =========\n");

/*Topshiriq sharti:
Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin
MASALAN: objectToArray({a: 10, b: 20}) return [['a', 10], ['b', 20]] */

// Masalaning yechimi:
// function objectToArray(obj: Record<string, unknown>): [string, unknown][] {
//   return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));
// console.log(objectToArray({ x: { y: 1 }, z: [2, 3] }));

/* IZOH: MEETINGDA yechildi
1. obj: Record<string, unknown>
   => Key'lari string, value'lari har xil type bo'lgan bitta object qabul qiladi.
2. [string, unknown][]
   => [key, value] juftliklaridan iborat nested array qaytaradi.
3. Object.entries(obj)
   => Har bir key va value'ni [key, value] qilib, bitta array ichiga yig'adi.
4. Birinchi natija
   => [['a', 10], ['b', 20]]
5. Ikkinchi natija
   => [['x', { y: 1 }], ['z', [2, 3]]]
      Faqat birinchi qavat aylanadi, ichkaridagi object o'zgarmaydi.
*/

/*=================== MITASK - P ============================
Topshiriq sharti:
Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin
MASALAN: objectToArray({a: 10, b: 20}) return [['a', 10], ['b', 20]] */

// Masalaning yechimi:
// function objectToArray(obj: object): [string, unknown][] {
//   const result = Object.entries(obj);

//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));
// console.log(objectToArray({ name: "Bruce", age: 25, isStudent: true }));

/* IZOH:
1. function objectToArray(obj: object): [string, unknown][]
   => Funksiya obj nomli bitta object qabul qiladi.
      [string, unknown] - bitta juftlik: key doim string, value har xil type bo'lishi mumkin.
      Oxiridagi [] - shunday juftliklardan iborat array, ya'ni nested array qaytadi.
2. const result = Object.entries(obj)
   => Object.entries() objectning har bir key va value'sini [key, value] qilib beradi
      va hammasini bitta array ichiga yig'adi.
      result qayta o'zgarmagani uchun const yozdik.
3. return result
   => Tayyor nested arrayni qaytaramiz.
4. console.log(...) birinchisi
   => [['a', 10], ['b', 20]]
5. console.log(...) ikkinchisi
   => [['name', 'Bruce'], ['age', 25], ['isStudent', true]]
      Value string, number yoki boolean bo'lsa ham ishlaydi.
*/

/*=================== MITASK - O ============================
Topshiriq sharti:
Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin
MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45
Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas. */

// Masalaning yechimi:
// function calculateSumOfNumbers(arr: unknown[]): number {
//   let sum = 0;

//   for (const item of arr) {
//     if (typeof item === "number") {
//       sum += item;
//     }
//   }

//   return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
// console.log(calculateSumOfNumbers(["30", { son: 5 }, false, 9, 9]));

/* IZOH:
1. function calculateSumOfNumbers(arr: unknown[]): number
   => Funksiya arr nomli array qabul qiladi.
      unknown[] - ichida har xil type'dagi qiymatlar bo'lishi mumkin.
      : number - funksiya son qaytaradi.
2. let sum = 0
   => Yig'indi saqlanadigan o'zgaruvchi, 0 dan boshlanadi.
      Qiymati o'zgargani uchun let yozdik.
3. for (const item of arr)
   => Array ichidagi qiymatlarni birma-bir olamiz. Har biri item deb nomlanadi.
4. if (typeof item === "number")
   => Qiymatning type'i number ekanini tekshiramiz.
      String, object va boolean o'tmaydi.
5. sum += item
   => Son bo'lsa, yig'indiga qo'shamiz. Bu sum = sum + item degani.
6. return sum
   => Loop tugagach, tayyor yig'indini qaytaramiz.
7. console.log(...) birinchisi
   => 10 + 35 = 45. "10", { son: 10 } va true qo'shilmaydi.
8. console.log(...) ikkinchisi
   => 9 + 9 = 18. "30", { son: 5 } va false qo'shilmaydi.
*/

/* Project stanards:
-Logging standars 
-Naming standars
 function, method, variable => CAMEL case => goHome
 class => PASCAL case => MemberService
 folder, file => KEBAB case 
 css => SNAKE case => button_style


 -Erorr handlings 

*/

/*
(Traditional) API
 Rest API 
 GrapQL API
 (RPC, GPRS) */

/* 
 Traditional FD => BSSR(admin) => EJS
 Modern      FD => SPA(user)  => REACT */

/*=================== MITASK - N ============================
Topshiriq sharti:
Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, 
orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.
MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false; */

// Masalaning yechimi:
// function palindromCheck(text: string): boolean {
//   // So'zni teskari aylantiramiz / Reverse the word
//   const reversed: string = text.split("").reverse().join("");

//   // Asl so'z bilan solishtiramiz / Compare with the original
//   return text === reversed;
// }

// console.log(palindromCheck("dad")); // true
// console.log(palindromCheck("son")); // false

/*=================== MITASK - M ============================
Topshiriq sharti:
Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin 
va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

// Masalaning yechimi:
// interface SquareNumber {
//   number: number;
//   square: number;
// }

// function getSquareNumbers(arr: number[]): SquareNumber[] {
//   return arr.map((num: number) => ({ number: num, square: num * num }));
// }

// console.log(getSquareNumbers([1, 2, 3]));
// console.log(getSquareNumbers([2, 4, 4]));
// console.log(getSquareNumbers([6, 12, 18]));

/*=================== MITASK - L ============================
Topshiriq sharti:
Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va 
sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil !gnidoc";
*/

// Masalaning yechimi:
// function reverseSentence(str: string): string {
//   return str
//     .split(" ")
//     .map((word: string) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("we like coding!"));
// console.log(reverseSentence("21ATIM"));
// console.log(reverseSentence("Hello world"));

// ikkinchi uslub (MEETINGda qilindi)
// const reverseSentence = (text: string): string =>
//   text.split("").reverse().join("").split(" ").reverse().join(" ");
// console.log(reverseSentence("we like coding!"));

//Compiled Language: JAVA, Golang, C, C++, C#, Rust   ==>  COMPILING & RUNNING

// Interpreted Language: NodeJS, Python, PHP, Ruby.  ==> RUNNING

//ERROR

// let box: string = "Hello";
// box = "100";

// const counter: number = "hi" // biz buni numberda chiqadi deb string yozsak error beryapti

// let stage: number | string = "hello";
// stage = 200;

// const pending: boolean = true;

// //INTERFACE
// interface INSONINTERFACE {
//   name: string;
//   age: number;
//   nation: string;
// }

// const inson: INSONINTERFACE = {
//   name: "Martin",
//   age: 30,
//   nation: "Australian",
// };
// console.log(inson);

// //TYPE ARRAY
// let skills: (number | string)[]; //number or string degani
// skills = ["Problem Solving", "Software Design", "Programming", 100];

// //TYPE CLASS
// class Person {
//   age: number;
//   firstName: string;
//   lastName: string;

//   constructor(age: number, firstName: string, lastName: string) {
//     this.age = age;
//     this.firstName = firstName;
//     this.lastName = lastName;
//   }
// }

// const person1 = new Person(24, "Bruce", "WAYNE");

//
//

//

// MUSTAHKAMLASH: TYPESCRIPT  TUTORIAL saytidagi

// console.log("BASIC TYPElari qolganlarini o`rganib chiqaman.(B1~B16)");
// console.log(
//   "MAVZULAR: TypeScript Types, Type Annotations, Type Inference, Number Type, String Type, Boolean Type,Object Type, Array Type, Tuple Types, Union Types, Unknown Type, Any Type, Enum Types, Type Aliases, String Literal Types,Never Type",
// );

/* 
B1)  TypeScript Types :
TypeScript inherits the built-in types from JavaScript. There are two main type categories:
Primitive types ==> string , number	, boolean, null, undefined, symbol
Object types ==> function, array, class etc. */

/* B2)  Type Annotations => TypeScript uses type annotations to explicitly specify types for identifiers such as variables, functions, objects, etc.
TypeScript uses the following syntax after an identifier as the type annotation, which type can be any valid type:
identifier: type;
In this syntax:
identifier can be a variable, constant, parameter, etc.
type can be any valid type in TypeScript.
Once you annotate an identifier with a type, you can use that identifier with the values of that type.If you assign values of different types, the TypeScript compiler will issue an error.
*/

/* B3)  Type Inference 
Type inference =  type yozmasam, TypeScript uni o'zi taxmin qilib qo'yadi.

1. Qayerda ishlaydi:

let counter = 0;                   // o'zi number deb biladi
function setCounter(max = 100) { }  // default qiymatdan: max number
function double(n: number) { return n * 2; }  // qaytish turi: number

2. Best common type(array'larda): TS barcha elementlarga mos keladigan bitta type tanlaydi.

let a = [1, 2, null];      // (number | null)[]
let b = [1, 2, "Cheese"];  // (number | string)[]

3. Contextual typing: TS type'ni kod qayerda turganiga qarab aniqlaydi.

document.addEventListener("click", (event) => {
  event.button;  // "click" bo'lgani uchun event = MouseEvent
});
document.addEventListener("scroll", (event) => {
  event.button;  // "scroll" da event oddiy Event, unda .button yo'q
});

Inference va annotation farqi:

Inference: type'ni TS o'zi aniqlaydi.
Annotation: type'ni o`zim yozishim kerak. 
o'zgaruvchini hozir e'lon qilib, qiymatni keyin berganda: let x: number;
TS type'ni aniqlay olmasa (yoki any deb qo'ysa)

Qisqasi: qiymat bersam, TS type'ni o'zi biladi.Qiymat bo'lmasa, type'ni o'zim yozishim kerak */

/* B4)  Number Type
 As in JavaScript, TypeScript supports the number literals for decimal, hexadecimal, binary, and octal literals:
let price: number; => Alternatively, you can initialize the price variable to a number:

let bin = 0b100;
let anotherBin: number = 0B010; => The binary number uses a leading zero followed by a lowercase or uppercase letter “B” e.g., 0b or 0B :

let octal: number = 0o10; => An octal number uses a leading zero followed by the letter o (since ES2015) 0o. The digits after 0o are numbers in the range 0 through 7:

let hexadecimal: number = 0XA; => Hexadecimal numbers use a leading zero followed by a lowercase or uppercase letter X (0x or 0X). The digits after the 0x must be in the range (0123456789ABCDEF). 

let big: bigint = 9007199254740991n; Big Integers 
The big integers represent whole numbers larger than 2^53 – 1. A bigint literal has the n character at the end of an integer literal like this:
*/

/*
B5)  String Type
Like JavaScript, TypeScript uses double quotes (") or single quotes (') to surround string literals:*/

// B7)  Object Type B6)  Boolean Type : misol yechib ko`ramiz
// shart: Agar name check qilganda faqat bruce ismi bo'lganda uni 'TEAM A LEADER, MIT GROUP' nomi va by default yoshi bilan chiqsin
/*
interface Person {
  name: string
  age: string | number | boolean
} 

const person: Person = {
  name: "Bruce",
  age: "24"
}

const person1: Person = {
  name: "David",
  age: 20
}

function check({ name, age }: Person) {
  return name === "Bruce" ? `TEAM A LEADER, MIT GROUP ${age}` : false
}

console.log(check(person))
console.log(check(person1))

console.log("=====================")
B8)  Array Type
const arr: (number | string)[] = []

arr.push(387)
arr.push("jddgjh")

console.log(arr)
*/

// B9)  Tuple Types => Use the tuple type to represent a fixed-length array with specific element types.
// let bgColor, headerColor: [number, number, number, number?];
// console.log("bgColor", (bgColor = [0, 255, 255, 0.5]));
// console.log("headerColor", (headerColor = [0, 255, 255]));

/* B10) Union Types (TypeScript union type)
Summary: In this tutorial, you will learn about TypeScript union types and how to use them to declare variables that can hold values of different types.

Introduction to TypeScript union type
Sometimes, you will run into a function that expects a parameter that is either a number or a string.For example: 
*/

/*TypeScript object Type
Summary: In this tutorial, you’ll learn about the TypeScript object type and how to use object type annotations to describe the structure of objects accurately.
Introduction to TypeScript object type 
The TypeScript object type represents all values that are not primitive types. The following are primitive types in TypeScript:


bu obyektga uni typelarini yozish uslubi lekin buni interface orqali yasalgandan afzalligi ko`p emas */

// let tanishtir: {
//   firstName: string;
//   lastName: string;
//   age: number;
//   jobTitle: string;
// };

// let ishchi: object;
// tanishtir = {
//   firstName: "tony",
//   lastName: "montana",
//   age: 44,
//   jobTitle: "criminal",
// };
// console.log(tanishtir);

// bundan interface uslubi yaxshiroq

/* B11) Unknown Type

let result: unknown;
result = [1, 2, 3];
const total = result.reduce((a: number, b: number) => a + b, 0);
console.log(total);

Output:
'result' is of type 'unknown'.
In this example, the result variable has the type of unknown. 
We assign an array the result value, but its type is still unknown.
Therefore, we cannot call the reduce() method of an array on it.
To call the reduce() method on the result variable, 
you need to use the type assertion to explicitly tell the TypeScript compiler that the type of the result is an array.
For example:*/

// let natija: unknown;
// natija = [1, 2, 3];

// const total = (natija as number[]).reduce((a: number, b: number) => a + b, 0);
// console.log("natija", total); // 6

/* In this example, we explicitly tell the TypeScript compiler that the type of the result is an array of numbers (result as number[]).
Therefore, we can call the reduce() method on the result array without any issues.*/

/* B12) Any Type => Sometimes, you may not know the type of a value because it comes from a third-party API.
In this case, you want to opt out of the type checking and allow the value to pass through the compile-time check.
To do that you can use the any type. */

// function add(a: any, b: any) {
//   if (typeof a === "number" && typeof b === "number") {
//     return a + b;
//   }
//   if (typeof a === "string" && typeof b === "string") {
//     return a.concat(b);
//   }
//   throw new Error("parameter number yoki string bo`lsin");
// }
// console.log(add(45, 423));
// console.log(add("MIT", "A12"));

/* B13) Enum Types => An enum is a group of named constant values
When to use an enum
  You should use an enum when you:
Have a small set of closely related fixed values.
And these values are known at compile time.*/

// enum Month {
//   Jan,
//   Feb,
//   Mar,
//   Apr,
//   May,
//   Jun,
//   Jul,
//   Aug,
//   Sep,
//   Oct,
//   Nov,
//   Dec,
// }

// function isItSummer(month: Month) {
//   let isSummer: boolean;
//   switch (month) {
//     case Month.Jun:
//     case Month.Jul:
//     case Month.Aug:
//       isSummer = true;
//       break;
//     default:
//       isSummer = false;
//       break;
//   }
//   return isSummer;
// }

// console.log(isItSummer(Month.Jun)); // true
// console.log(isItSummer(6)); // true

// /*B14) Type Aliases
// Intersection Types
//  The following example shows how to create a type alias for the intersection type Personal & Contact: */
// type Personal = {
//   name: string;
//   age: number;
// };

// type Contact = {
//   email: string;
//   phone: string;
// };

// type Candidate = Personal & Contact;

// let candidate: Candidate = {
//   name: "Bruce",
//   age: 24,
//   email: "email@example.com",
//   phone: "(000)-123-4567",
// };

// console.log(candidate);

// 21.dec dushanba darsdagini qaytarish

// TYPE INTERFACE

// interface PersonType {
//   name: string;
//   age: number;
//   married?: boolean; //OPTIONAL
// }

// const person: PersonType = {
//   name: "Martin",
//   age: 30,
// };

// console.log("person", person);

/* B15) String Literal Types => o‘zgaruvchiga faqat oldindan belgilangan aniq matn qiymatlarini qabul qilishga ruxsat beradigan type.
1. Oddiy string va String Literal farqi
Oddiy string istalgan matnni qabul qiladi: 

let status: string;


status = "error";   // 
status = "salom";   // 

String Literal esa faqat belgilangan qiymatni qabul qiladi:



Demak, string matnning turini belgilaydi, String Literal esa uning aniq qiymatini ham belgilaydi.

2. Union Type bilan ishlatish
Bir nechta qiymatga ruxsat bermoqchi bo‘lsak, | (yoki) operatoridan foydalanamiz.
let mouseEvent: "click" | "dblclick" | "mouseup" | "mousedown";
TypeScript shu to‘rtta qiymatdan boshqa qiymat yozishingizga yo‘l qo‘ymaydi.

3. Type Alias
Tasavvur qiling, bir xil type'ni bir nechta o‘zgaruvchida ishlatmoqchisiz. */

// Yomon uslub:
// let event1: "click" | "dblclick" | "mouseup" | "mousedown";
// let event2: "click" | "dblclick" | "mouseup" | "mousedown";
// let event3: "click" | "dblclick" | "mouseup" | "mousedown";

// Kod takrorlanyapti. Keyinchalik qiymatlarni o‘zgartirish ham qiyinlashadi.

// Professional uslub:
// type MyMouseEvent = "click" | "dblclick" | "mouseup" | "mousedown";

// let event1: MyMouseEvent;
// let event2: MyMouseEvent;
// let event3: MyMouseEvent;

/*
type yordamida qayta foydalanish mumkin bo‘lgan maxsus type yaratdik.
4. Real loyihada ishlatilishi
Masalan, ZenMart loyihangda buyurtma holatini boshqarish:*/
/*
type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";

let orderStatus: OrderStatus = "pending";

orderStatus = "paid";    
orderStatus = "shipped";
orderStatus = "hello"; */

/*
Order lifecycle
1. pending — To‘lov kutilmoqda.
2. paid — To‘lov amalga oshirildi.
3. shipped — Mahsulot jo‘natildi.
4. delivered — Mahsulot yetkazildi.
cancelled — Buyurtma bekor qilindi.*/

/*   Yoki foydalanuvchi huquqlarini belgilashda:
type UserRole = "admin" | "seller" | "customer";

function checkRole(role: UserRole) {
  console.log(role);
}

checkRole("admin"); // 
checkRole("hacker"); */

/*
Muhim: String Literal Type dasturlash paytida xatolarni aniqlaydi, lekin serverga tashqaridan keladigan ma’lumotlarni avtomatik tekshirmaydi. Buning uchun runtime validation ham kerak.
5. Esda saqlash
Tushuncha	Misol	Vazifasi
String	string	Istalgan matn
Literal Type	"admin"	Bitta aniq qiymat
Union Type	"admin" | "user"	Bir nechta ruxsat etilgan qiymat
Type Alias	type Role = ...	Type'ga nom berish va qayta ishlatish */

/* B16) Never Type
`never` Type

`never` — hech qanday qiymatni qabul qilmaydigan type.

```
let value: never = "hello"; 
```
Qayerda ishlatiladi?

- Doim xatolik chiqaradigan funksiyalarda.
- Cheksiz sikllarda.
- `switch` ichida unutilgan `case`larni aniqlashda.

default:
    const unreachable: never = role;
    throw new Error("Invalid role");

- `never` — xatoni kod yozish vaqtida aniqlaydi.
- `throw` — xatolikni dastur ishlayotganida chiqaradi.

**Farqi:** `void` qiymat qaytarmaydi, `never` esa hech qachon normal yakunlanmaydi. */

// console.log("B1~B16 ENDED");

// let discount: number;
// let itemCount = 11;

// if (itemCount > 0 && itemCount <= 5) {
//   //If the number of items is less than or equal to 5, the discount is 5%. The statement in the if branch executes.
//   discount = 5;
// } else if (itemCount > 5 && itemCount <= 10) {
//   // If the number of items is less than or equal to 10, the discount is 10%. The statement in the else if branch executes.
//   discount = 10;
// } else {
//   // When the number of items is greater than 10, the discount is 15%. The statement in the else branch executes
//   discount = 15;
// }

// console.log(`Siz ${discount}% chegirma oldingiz. `);

/* Bu misolda mahsulotlar soni har doim noldan katta deb hisoblanadi. Biroq, mahsulotlar soni noldan kichik yoki 10 dan katta bo‘lsa, 15% chegirma qo‘llaniladi. 
lekin kamchilik bor uni hozir else o`zini emas else ifdan foydalanib yozaman :

let discount: number;
let itemCount = 11;

if (itemCount > 0 && itemCount <= 5) {
  discount = 5; // 5% discount
} else if (itemCount > 5 && itemCount <= 10) {
  discount = 10; // 10% discount
} else if (itemCount > 10) {
  discount = 15; // 15%
} else {
  throw new Error('The number of items cannot be negative!');
}
console.log(`Siz ${discount}% chegirma oldingiz. `);
 ENDI MANTIQ ANCHA YAXSHILANDI

*/

//======== MEETING ============
/*
import mongoose from "mongoose";
 import db from "./server";

MongoDB
async function createMember(name: string, age: number) {
  if (!Number.isInteger(age) || age < 18) {
    return console.log("Yosh 18 dan kichik yoki noto‘g‘ri!");
  }

  await db.collection("members").insertOne({
    name: name,
    age: age,
  });

  console.log("Member yaratildi!");
}

createMember("Rafael", 16); // Error
createMember("Rafael", 20); // Okay
*/

/*
Bu ishlaydi. 
Lekin noto‘g‘ri qiymat kelsa, uni tekshirish logikasini yozish yoki database validation sozlash kerak!!!
*/

//
//
//

/*  Mongoose
const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, min: 18 },
});

const Member = mongoose.model("Member", memberSchema);

await Member.create({
  name: "Rafael",
  age: 15,
});

Bu safar Mongoose xato beradi, chunki yosh uchun belgilangan talab 18

import dotenv from "dotenv";

dotenv.config();

if (typeof process.env.Is_Admin === "string") {
  console.log("nega ishlayapti?");
} else {
  console.log("ishga tushdim");
}


//    INTERFACE
interface Member1 {
  name: string;
  age?: number;
}

interface Admin1 extends Member1 {
  role: string;
}

interface Member1 {
  isMarried: boolean;
}


//    TYPE
type Member2 = {
  name: string;
  age: number;
};

type Admin2 = Member2 & {
  role: string;
};

//

type Person = Record<"name" | "surname", string>;

let key: Person[] = [];

key.push({ name: "Eshmat", surname: "falonchiyev" });

console.log(key);

*/

// Architecture Pattern: MVC (Model View Controller),
//  DI(Dependency Injection), MVP(Model View Presenter)

//Design Pattern: Middleware, Decorator

// TASK M: getSquareNumbers

// har bir qator analiz bilan

// Object shakli. Faqat type tekshirish uchun, JS'da yo'qoladi
// interface SquareNumber {
//   number: number; // property nomi: type'i
//   square: number; // majburiy, unutilsa TS xato beradi
// }

// // arr: faqat raqamlardan iborat array qabul qiladi
// // SquareNumber[]: shunday objectlardan iborat array qaytaradi
// function getSquareNumbers(arr: number[]): SquareNumber[] {
//   // map har bir elementni olib, yangi array yasaydi
//   return arr.map((num: number): SquareNumber => {
//     // raqamning o'zi va kvadratidan object yasaymiz
//     return { number: num, square: num * num };
//   });
// }

// // natijani type'i bilan saqlaymiz
// const result: SquareNumber[] = getSquareNumbers([1, 2, 3]);

// console.log(result);
// [ { number: 1, square: 1 }, { number: 2, square: 4 }, { number: 3, square: 9 } ]

/*
  TypeScript mashqlar
  Mavzu: Basic Types + Control Flow (if else, switch, for, while, do while, break)

  Qoidalar
  1. Parametr va return type'ni har doim yozing
  2. any ishlatmang
  3. Har bir yechimni console.log bilan tekshiring
*/

// export {}; // faylni alohida modul qiladi

/*#################### 1-DARAJA: if else ####################*/

/*=================== TASK 1: Kino chiptasi ===================
Topshiriq sharti:
Shunday function yozing, u yoshni (number) qabul qilsin va chipta narxini qaytarsin:
 MASALAN:
getTicketPrice(5)  return 0
getTicketPrice(17) return 5000
getTicketPrice(65) return 3000
getTicketPrice(-2) return -1*/

// Masalaning yechimi:
// function getTicketPrice(age: number): number {
//   if (age < 0) {
//     // manfiy yosh / negative age
//     return -1;
//   } else if (age < 7) {
//     // 0-6 yosh / age 0-6
//     return 0;
//   } else if (age <= 17) {
//     // 7-17 yosh / age 7-17
//     return 5000;
//   } else if (age <= 64) {
//     // 18-64 yosh / age 18-64
//     return 10000;
//   } else {
//     // 65 va katta / 65 and older
//     return 3000;
//   }
// }

// console.log(getTicketPrice(5)); // 0
// console.log(getTicketPrice(17)); // 5000
// console.log(getTicketPrice(65)); // 3000
// console.log(getTicketPrice(-2)); // -1

// /*=================== TASK 2: Parol kuchi ===================
// Topshiriq sharti:
// Shunday function yozing, u parolni (string) qabul qilsin va uning kuchini qaytarsin:
//   uzunligi 6 dan kichik                          -> "weak"
//   uzunligi 10 yoki undan katta VA raqami bor     -> "strong"
//   qolgan barcha holatlar                         -> "medium"
// Return type oddiy string emas, literal type bolsin: "weak" | "medium" | "strong"

// MASALAN:
// checkPassword("abc1")         return "weak"
// checkPassword("abcdefghijkl") return "medium"
// checkPassword("abcdefghij1")  return "strong"
// */

// // Masalaning yechimi:
// // Faqat shu 3 ta qiymat mumkin
// type PasswordStrength = "kuchsiz parol" | "ortacha parol" | "kuchli parol";

// function checkPassword(password: string): PasswordStrength {
//   // Parolda raqam bormi? / Does it contain a digit?
//   const hasNumber: boolean = /\d/.test(password);

//   if (password.length < 6) return "kuchsiz parol";
//   if (password.length >= 10 && hasNumber) return "kuchli parol";
//   return "ortacha parol";
// }

// console.log(checkPassword("abc1")); // kuchsiz parol
// console.log(checkPassword("abcdefghijkl")); // ortacha parol
// console.log(checkPassword("abcdefghij1")); // kuchli parol

// /*=================== TASK 3: Qiymatni tasvirlash ===================
// Topshiriq sharti:
// Shunday function yozing, u string | number | boolean qabul qilsin va type'iga qarab string qaytarsin:
//   string  -> "text: <uzunligi>"
//   number  -> "even" (juft) yoki "odd" (toq)
//   boolean -> "yes" yoki "no"

// MASALAN:
// describeValue("hello") return "text: 5"
// describeValue(7)       return "odd"
// describeValue(true)    return "yes"
// */

// // Masalaning yechimi:
// function describeValue(value: string | number | boolean): string {
//   // Bu yerda value
//   if (typeof value === "string") return `text: ${value.length}`;

//   // Bu yerda value: number
//   if (typeof value === "number") return value % 2 === 0 ? "even" : "odd";

//   // Faqat boolean qoldi
//   return value ? "yes" : "no";
// }

// console.log(describeValue("hello")); // text: 5
// console.log(describeValue(7)); // odd
// console.log(describeValue(true)); // yes

/*#################### 2-DARAJA: switch case ####################*/

/*=================== TASK 4: Buyurtma holati ===================
Topshiriq sharti:
OrderStatus nomli enum yarating: Pending, Paid, Shipped, Delivered.
Shunday function yozing, u OrderStatus qabul qilsin va switch orqali xabar qaytarsin:
  Pending   -> "Waiting for payment"
  Paid      -> "Preparing your order"
  Shipped   -> "On the way"
  Delivered -> "Completed"

MASALAN:
getStatusMessage(OrderStatus.Shipped) return "On the way"
*/

// Masalaning yechimi:
// enum OrderStatus {
//   Pending = "Pending",
//   Paid = "PAID",
//   Shipped = "SHIPPED",
//   Delivered = "DELIVERED",
// }

// function getStatusMessage(status: OrderStatus): string {
//   switch (status) {
//     case OrderStatus.Pending:
//       return "waiting for payment";
//     case OrderStatus.Paid:
//       return "Preparing for your order";
//     case OrderStatus.Shipped:
//       return "on the way";
//     case OrderStatus.Delivered:
//       return "Completed";
//   }
// }

// console.log(getStatusMessage(OrderStatus.Shipped));

/*=================== TASK 5: Kalkulyator ===================
Topshiriq sharti:
Shunday function yozing, u ikkita raqam va amalni qabul qilsin.
Amal faqat shulardan biri bolsin: "+" | "-" | "*" | "/"
Natijani qaytarsin. Agar 0 ga bolinsa, "Cannot divide by zero" qaytarsin.
Return type qanday bolishini ozingiz oylab toping.

MASALAN:
calculate(6, 3, "*") return 18
calculate(6, 3, "/") return 2
calculate(6, 0, "/") return "Cannot divide by zero"
*/

// Masalaning yechimi:
// type Operator = "+" | "-" | "*" | "/";

// function calculate(a: number, b: number, operator: Operator): number | string {
//   switch (operator) {
//     case "+":
//       return a + b;
//     case "-":
//       return a - b;
//     case "*":
//       return a * b;
//     case "/":
//       return b === 0 ? "Cannot divide by zero" : a / b;
//   }
// }

// console.log(calculate(6, 3, "*")); // 18
// console.log(calculate(6, 3, "/")); // 2
// console.log(calculate(6, 0, "/")); // "Cannot divide by zero"

/* IZOH:
1. type Operator => literal union: faqat shu 4 ta belgidan biri bo'lishi mumkin. calculate(6, 3, "%") yozsangiz, TS kod ishlamasdan oldin xato beradi
2. number | string => return type: odatda son qaytadi, 0 ga bo'linganda esa matn. Shuning uchun ikkalasi ham yoziladi
3. switch (operator) => amalga qarab kerakli case ishlaydi
4. b === 0 ? ... : a / b => bo'lishdan oldin 0 ni tekshiradi. Tekshirilmasa JS xato bermaydi, 6 / 0 Infinity qaytaradi
5. break kerak emas => har bir case'da return bor, u functionni to'xtatadi
6. default kerak emas => TS 4 ta variantning hammasi yozilganini biladi (strict rejimda)
*/

/*=================== TASK 6: Oydagi kunlar ===================
Topshiriq sharti:
Shunday function yozing, u oy raqamini (1-12) va kabisa yilmi (boolean) qabul qilsin
va shu oyda necha kun borligini qaytarsin. Notogri oy uchun null qaytarsin.
Shart: bir xil natijali case'larni birlashtiring, 12 marta return yozmang.

MASALAN:
getDaysInMonth(4, false)  return 30
getDaysInMonth(2, true)   return 29
getDaysInMonth(2, false)  return 28
getDaysInMonth(13, false) return null
*/

// Masalaning yechimi:
// function getDaysInMonth(month: number, isLeap: boolean): number | null {
//   switch (month) {
//     case 2:
//       return isLeap ? 29 : 28;
//     case 4:
//     case 6:
//     case 9:
//     case 11:
//       return 30;
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//       return 31;
//     default:
//       return null;
//   }
// }

// console.log(getDaysInMonth(4, false)); // 30
// console.log(getDaysInMonth(2, true)); // 29
// console.log(getDaysInMonth(2, false)); // 28
// console.log(getDaysInMonth(13, false)); // null

/* IZOH:
1. month: number, isLeap: boolean => oy raqami va kabisa yilmi (true/false)
2. : number | null => function yo son, yo null qaytaradi
3. switch (month) => oy raqamini case'lar bilan solishtiradi
4. case 2 => fevral: kabisa bo'lsa 29, bo'lmasa 28 (ternary operator)
5. case 4, 6, 9, 11 => return yozilmagan case keyingisiga tushib ketadi (fall-through), shuning uchun 4 ta oyga bitta return 30 yetadi
6. case 1, 3, 5, 7, 8, 10, 12 => xuddi shu usulda 7 ta oyga bitta return 31
7. default => 1-12 dan boshqa har qanday son uchun null
8. break kerak emas => return functionni o'zi to'xtatadi
*/

/*#################### 3-DARAJA: for ####################*/

/*=================== TASK 7: Unli harflar ===================
Topshiriq sharti:
Shunday function yozing, u string qabul qilsin va ichida nechta unli harf (a, e, i, o, u)
borligini qaytarsin. Katta va kichik harflar farq qilmasin.

MASALAN:
countVowels("TypeScript") return 2
countVowels("AEIOU")      return 5
countVowels("xyz")        return 0
*/

// Masalaning yechimi:
// function countVowels(text: string): number {
//   const vowels = "aeiou";
//   let count = 0;

//   for (const letter of text.toLowerCase()) {
//     if (vowels.includes(letter)) count++;
//   }

//   return count;
// }

// console.log(countVowels("TypeScript")); // 2
// console.log(countVowels("AEIOU")); // 5
// console.log(countVowels("xyz")); // 0

/* IZOH:
1. text: string => string qabul qiladi, : number => son qaytaradi
2. const vowels = "aeiou" => qidiriladigan unli harflar
3. let count = 0 => hisoblagich, function ichida turadi, shunda har chaqiruvda 0 dan boshlanadi
4. text.toLowerCase() => hammasini kichik harfga o'tkazadi, shuning uchun "A" va "a" bir xil sanaladi
5. for...of => string'ni bittadan harf qilib aylanadi
6. vowels.includes(letter) => harf unlilar ichida bo'lsa true, shunda count bittaga oshadi
7. return count => loop tugagandan keyin natijani qaytaradi (loop ichida yozilsa, birinchi harfdayoq to'xtab qoladi)
*/

/*=================== TASK 8: Sozlar uzunligi ===================
Topshiriq sharti:
Shunday function yozing, u sozlardan iborat array qabul qilsin va har bir soz uchun
sozning ozi va uzunligidan tashkil topgan object hosil qilib, ularni array ichida qaytarsin.
Object uchun type alias yarating. map ishlatmang, for ishlating.

MASALAN:
getWordLengths(["cat", "house"]) return [{word: "cat", length: 3}, {word: "house", length: 5}]
getWordLengths([])               return []
*/

// Masalaning yechimi:
// type WordLength = {
//   word: string;
//   length: number;
// };

// function getWordLengths(words: string[]): WordLength[] {
//   const result: WordLength[] = [];

//   for (const word of words) {
//     result.push({ word: word, length: word.length });
//   }

//   return result;
// }

// console.log(getWordLengths(["cat", "house"])); // [{ word: "cat", length: 3 }, { word: "house", length: 5 }]
// console.log(getWordLengths([])); // []

/* IZOH:
1. type WordLength => type alias: object ichida word (string) va length (number) bo'lishi shart
2. words: string[] => string'lardan iborat array qabul qiladi
3. : WordLength[] => shu tipdagi object'lar array'ini qaytaradi
4. const result: WordLength[] = [] => natija yig'iladigan bo'sh array, tipi yozilgani uchun noto'g'ri object qo'shsangiz TS xato beradi
5. for...of => so'zlarni bittadan aylanadi
6. result.push({...}) => har bir so'z uchun yangi object yasab, array oxiriga qo'shadi
7. word.length => so'zdagi harflar soni
8. return result => bo'sh array kelsa loop umuman ishlamaydi va [] qaytadi
*/

/*=================== TASK 9: FizzBuzz ===================
Topshiriq sharti:
Shunday function yozing, u n raqamini qabul qilsin va 1 dan n gacha array qaytarsin:
  3 ga ham, 5 ga ham bolinsa -> "FizzBuzz"
  faqat 3 ga bolinsa         -> "Fizz"
  faqat 5 ga bolinsa         -> "Buzz"
  aks holda                  -> raqamning ozi (number)

MASALAN:
fizzBuzz(5) return [1, 2, "Fizz", 4, "Buzz"]
fizzBuzz(15) ning oxirgi elementi "FizzBuzz"
*/

// Masalaning yechimi:
// function fizzBuzz(n: number): (number | string)[] {
//   const result: (number | string)[] = [];

//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) result.push("FizzBuzz");
//     else if (i % 3 === 0) result.push("Fizz");
//     else if (i % 5 === 0) result.push("Buzz");
//     else result.push(i);
//   }

//   return result;
// }

// console.log(fizzBuzz(5)); // [1, 2, "Fizz", 4, "Buzz"]
// console.log(fizzBuzz(15)[14]); // "FizzBuzz"

/* IZOH:
1. (number | string)[] => array ichida ham son, ham string bo'lishi mumkin (union type). Qavs shart: number | string[] desangiz "son yoki string'lar array'i" degani bo'lib qoladi
2. const result = [] => natija yig'iladigan bo'sh array
3. let i = 1; i <= n => 1 dan boshlanadi va n ning o'zi ham kiradi
4. i % 3 === 0 => % bo'lishdan qolgan qoldiq, 0 bo'lsa son qoldiqsiz bo'linadi
5. && sharti BIRINCHI turadi => aks holda 15 "Fizz" shartiga tushib qoladi va "FizzBuzz" hech qachon chiqmaydi
6. else if => faqat bitta shart ishlaydi, qolganlari tekshirilmaydi
7. else result.push(i) => hech biriga bo'linmasa sonning o'zi (number) qo'shiladi
8. fizzBuzz(15)[14] => index 0 dan boshlanadi, shuning uchun 15-element index 14 da
*/

/*=================== TASK 10: Eng kichik va eng katta ===================
Topshiriq sharti:
Shunday function yozing, u raqamlar arrayini qabul qilsin va tuple qaytarsin: [min, max]
Array bosh bolsa, null qaytarsin. Math.min, Math.max va sort ishlatmang.

MASALAN:
findMinMax([4, -2, 9, 1]) return [-2, 9]
findMinMax([-5, -3])      return [-5, -3]
findMinMax([])            return null
*/

// Masalaning yechimi:
// function findMinMax(numbers: number[]): [number, number] | null {
//   if (numbers.length === 0) return null;

//   let min = numbers[0];
//   let max = numbers[0];

//   for (const num of numbers) {
//     if (num < min) min = num;
//     if (num > max) max = num;
//   }

//   return [min, max];
// }

// console.log(findMinMax([4, -2, 9, 1])); // [-2, 9]
// console.log(findMinMax([-5, -3])); // [-5, -3]
// console.log(findMinMax([])); // null

/* IZOH:
1. [number, number] | null => tuple: aynan 2 ta sondan iborat array, yoki null. number[] esa istalgancha son degani
2. numbers.length === 0 => array bo'sh bo'lsa darrov null qaytaradi, pastdagi kod ishlamaydi
3. let min = numbers[0], max = numbers[0] => boshlanishiga birinchi elementni olamiz
4. 0 dan boshlash XATO => [-5, -3] da max 0 bo'lib qolardi, lekin array ichida 0 yo'q
5. num < min => undan kichik son topilsa, min yangilanadi
6. num > max => undan katta son topilsa, max yangilanadi
7. return [min, max] => tartib muhim: avval min, keyin max
*/

/*=================== TASK 11: Faqat raqamlar yigindisi ===================
Topshiriq sharti:
Shunday function yozing, u unknown[] qabul qilsin va faqat number type'dagi
elementlar yigindisini qaytarsin. "5" string, demak u hisobga kirmaydi.

MASALAN:
sumOnlyNumbers([1, "5", true, 10, null]) return 11
sumOnlyNumbers(["a", "b"])               return 0
*/

// Masalaning yechimi:
// function sumOnlyNumbers(items: unknown[]): number {
//   let sum = 0;

//   for (const item of items) {
//     if (typeof item === "number") sum += item;
//   }

//   return sum;
// }

// console.log(sumOnlyNumbers([1, "5", true, 10, null])); // 11
// console.log(sumOnlyNumbers(["a", "b"])); // 0

/* IZOH:
1. items: unknown[] => ichida istalgan tipdagi elementlar bo'lishi mumkin bo'lgan array
2. unknown va any farqi => any'da TS hech narsani tekshirmaydi, unknown'da esa tipini tekshirmaguningizcha ishlatishga ruxsat bermaydi
3. let sum = 0 => yig'indi 0 dan boshlanadi, son topilmasa shu 0 qaytadi
4. typeof item === "number" => type narrowing: if ichida TS endi item'ni number deb biladi, shuning uchun qo'shish mumkin
5. "5" => typeof "string", true => "boolean", null => "object", shuning uchun ular hisobga kirmaydi
6. sum += item => sum = sum + item degani
*/

/*=================== TASK 12: Palindrom ===================
Topshiriq sharti:
Shunday function yozing, u string qabul qilsin va u palindrom (ikki tomondan bir xil oqiladi)
bolsa true, aks holda false qaytarsin. Katta va kichik harflar farq qilmasin.
reverse ishlatmang.

MASALAN:
isPalindrome("Level") return true
isPalindrome("hello") return false
*/

// Masalaning yechimi:
// function isPalindrome(text: string): boolean {
//   const word = text.toLowerCase();

//   for (let i = 0; i < word.length / 2; i++) {
//     if (word[i] !== word[word.length - 1 - i]) return false;
//   }

//   return true;
// }

// console.log(isPalindrome("Level")); // true
// console.log(isPalindrome("hello")); // false

/* IZOH:
1. text.toLowerCase() => "Level" ni "level" qiladi, katta-kichik harf farqi yo'qoladi
2. i < word.length / 2 => so'zning yarmigacha borish yetadi, chunki har qadamda ikki tomondan bittadan harf tekshiriladi
3. word[i] => boshidan i-harf
4. word[word.length - 1 - i] => oxiridan i-harf. "level" uchun: i=0 da index 4, i=1 da index 3
5. !== bo'lsa return false => bitta juftlik mos kelmasa, darrov to'xtaydi
6. return true => loop'dan KEYIN turadi: hamma juftlik mos kelgandagina palindrom. Loop ichiga yozilsa, birinchi harfdayoq true qaytarib yuboradi

"hello": h va o teng emas => false
"level": l=l, e=e, o'rtadagi v o'zi bilan teng => true
*/

/*#################### 4-DARAJA: while, do while ####################*/

/*=================== TASK 13: Raqamlar yigindisi ===================
Topshiriq sharti:
Shunday function yozing, u musbat butun son qabul qilsin va uning raqamlari yigindisini qaytarsin.
Sonni string'ga aylantirmang, while bilan yeching.

MASALAN:
sumDigits(1234) return 10
sumDigits(905)  return 14
*/

// Masalaning yechimi:

/*=================== TASK 14: Jamgarma ===================
Topshiriq sharti:
Shunday function yozing, u boshlangich pul, yillik foiz va maqsad summani qabul qilsin
va maqsadga yetish uchun necha yil kerakligini qaytarsin.
Har yili pul shu foizga kopayadi. Pul yoki foiz 0 yoki manfiy bolsa, -1 qaytarsin.

MASALAN:
yearsToGoal(1000, 10, 1300) return 3    (1100 -> 1210 -> 1331)
yearsToGoal(500, 5, 500)    return 0
yearsToGoal(1000, 0, 2000)  return -1
*/

// Masalaning yechimi:

/*=================== TASK 15: Collatz qadamlari ===================
Topshiriq sharti:
Shunday function yozing, u musbat butun son qabul qilsin va u 1 ga yetguncha
necha qadam ketishini qaytarsin:
  son juft bolsa -> 2 ga boling
  son toq bolsa  -> 3 ga kopaytirib, 1 qoshing

MASALAN:
collatzSteps(6) return 8    (6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1)
collatzSteps(1) return 0
*/

// Masalaning yechimi:

/*=================== TASK 16: Nechta raqam bor ===================
Topshiriq sharti:
Shunday function yozing, u 0 yoki musbat butun son qabul qilsin va unda nechta raqam
borligini qaytarsin. do while ishlating, string'ga aylantirmang.
Oylab koring: nega bu yerda while emas, do while qulayroq? (0 ga etibor bering)

MASALAN:
countDigits(4821) return 4
countDigits(0)    return 1
*/

// Masalaning yechimi:

/*#################### 5-DARAJA: break + aralash ####################*/

/*=================== TASK 17: Byudjet ===================
Topshiriq sharti:
Shunday function yozing, u narxlar arrayi va byudjetni qabul qilsin.
Mahsulotlar tartib bilan olinadi. Pul yetmagan birinchi mahsulotda toxtang (break)
va nechta mahsulot olinganini qaytaring.

MASALAN:
countAffordable([30, 20, 40, 5], 60) return 2    (40 ga yetmadi, 5 ga otilmaydi)
countAffordable([100], 50)           return 0
*/

// Masalaning yechimi:

/*=================== TASK 18: Two Sum ===================
Topshiriq sharti:
Shunday function yozing, u raqamlar arrayi va target qabul qilsin.
Yigindisi target'ga teng bolgan ikkita elementning indekslarini tuple qilib qaytarsin.
Topilmasa null qaytarsin. Bitta elementni ikki marta ishlatish mumkin emas.

MASALAN:
twoSum([2, 7, 11, 15], 9) return [0, 1]
twoSum([3, 2, 4], 6)      return [1, 2]
twoSum([1, 2], 10)        return null
*/

// Masalaning yechimi:

/*=================== TASK 19: Shakl yuzasi ===================
Topshiriq sharti:
Uchta type alias yarating, har birida kind nomli literal property bolsin:
  Circle    -> kind: "circle",    radius
  Square    -> kind: "square",    side
  Rectangle -> kind: "rectangle", width, height
Ularni Shape nomli union type'ga birlashtiring.
Shunday function yozing, u Shape qabul qilsin va switch (shape.kind) orqali yuzasini qaytarsin.
default qismida never type'dan foydalaning: yangi shakl qoshilib, case'i unutilsa,
TypeScript xato korsatsin.

MASALAN:
getArea({ kind: "square", side: 4 })                return 16
getArea({ kind: "rectangle", width: 3, height: 5 }) return 15
getArea({ kind: "circle", radius: 1 })              return 3.141592653589793
*/

// Masalaning yechimi:

/*=================== TASK 20: Mini bankomat ===================
Topshiriq sharti:
Transaction nomli tuple type yarating: [amal, summa], amal faqat "deposit" | "withdraw".
Shunday function yozing, u boshlangich balans va Transaction arrayini qabul qilsin:
  deposit  -> balansga qoshiladi
  withdraw -> balansdan ayiriladi
Yechishga pul yetmasa, amal bajarilmasin va butun jarayon shu yerda toxtasin.
Yakuniy balans va bajarilgan amallar sonini object qilib qaytarsin.
Diqqat: switch ichidagi break tashqi for'ni toxtatmaydi.

MASALAN:
runTransactions(100, [["deposit", 50], ["withdraw", 120], ["withdraw", 80], ["deposit", 10]])
return { balance: 30, completed: 2 }

runTransactions(0, []) return { balance: 0, completed: 0 }
*/

// Masalaning yechimi:
