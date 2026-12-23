console.log("hello world");

//Compiled Language: JAVA, Golang, C, C++, C#, Rust   ==>  COMPILING & RUNNING

// Interpretted Language: NodeJS, Python, PHP, Ruby.  ==> RUNNING

//ERROR

let box: string = "Hello";
box = "100";

// const counter: number = "hi" // biz buni numberda chiqadi deb string yozsak error beryapti

let stage: number | string = "hello";
stage = 200;

const pending: boolean = true;

//INTERFACE
interface INSONINTERFACE {
  name: string;
  age: number;
  nation: string;
}

const inson: INSONINTERFACE = {
  name: "Martin",
  age: 30,
  nation: "Australian",
};
console.log(inson);

//TYPE ARRAY
let skills: (number | string)[]; //number or string degani
skills = ["Problem Sovling", "Software Design", "Programming", 100];

//TYPE CLASS
class Person {
  age: number;
  firstName: string;
  lastName: string;

  constructor(age: number, firstName: string, lastName: string) {
    this.age = age;
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

const person1 = new Person(24, "Bruce", "WAYNE");

//

//

//

//

//

//

//

//

//

// MUSTAHKMLASH: TYPESCRIPT  TUTORIAL saytidagi

console.log("BASIC TYPElari qolganlarini o`rganib chiqaman.(B1~B16)");
console.log(
  "MAVZULAR: TypeScript Types, Type Annotations, Type Inference, Number Type, String Type, Boolean Type,Object Type, Array Type, Tuple Types, Union Types, Unknown Type, Any Type, Enum Types, Type Aliases, String Literal Types,Never Type",
);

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
Annotation: type'ni o`zim yozishiim kerak. 
o'zgaruvchini hozir e'lon qilib, qiymatni keyin berganda: let x: number;
TS type'ni aniqlay olmasa (yoki any deb qo'ysa)

Qisqasi: qiymat bersam, TS type'ni o'zi biladi.Qiymat bo'lmasa, type'ni o'zim yozishiim kerak */

/* B4)  Number Type
 As in JavaScript, TypeScript supports the number literals for decimal, hexadecimal, binary, and octal literals:
let price: number; => Alternatively, you can initialize the price variable to a number:

let bin = 0b100;
let anotherBin: number = 0B010; => The binary number uses a leading zero followed by a lowercase or uppercase letter “B” e.g., 0b or 0B :

let octal: number = 0o10; => An octal number uses a leading zero followed by the letter o (since ES2015) 0o. The digits after 0o are numbers in the range 0 through 7:

let hexadecimal: number = 0XA; => Hexadecimal numbers use a leading zero followed by a lowercase or uppercase letter X (0x or 0X). The digits after the 0x must be in the range (0123456789ABCDEF). 

let big: bigint = 9007199254740991n; Big Integers 
The big integers represent whole numbers larger than 253 – 1. A bigint literal has the n character at the end of an integer literal like this:
*/

/*
B5)  String Type
Like JavaScript, TypeScript uses double quotes (") or single quotes (') to surround string literals:*/

// B7)  Object Type B6)  Boolean Type : misol yechib ko`ramiz
// shart: Agar name check qilganda faqat bruce ismi bo'lganda uni 'TEAM A LEADER, MIT GROUP' nomi va bydeafult yoshi bilan chiqsin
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

console.log(=====================)
B8)  Array Type
const arr: (number | string)[] = []

arr.push(387)
arr.push("jddgjh")

console.log(arr)
*/

// B9)  Tuple Types => Use the tuple type to represent a fixed-length array with specific element types.
let bgColor, headerColor: [number, number, number, number?];
console.log("bgColor", (bgColor = [0, 255, 255, 0.5]));
console.log("headerColor", (headerColor = [0, 255, 255]));

/* B10) Union Types TypeScript union Type (any)
Summary: In this tutorial, you will learn about TypeScript union types and how to use them to declare variables that can hold values of different types.

Introduction to TypeScript union type
Sometimes, you will run into a function that expects a parameter that is either a number or a string.For example: 
*/

/*TypeScript object Type
Summary: In this tutorial, you’ll learn about the TypeScript object type and how to use object type annotations to describe the structure of objects accurately.
Introduction to TypeScript object type 
The TypeScript object type represents all values that are not primitive types. The following are primitive types in TypeScript:


bu obyektga uni typelarini yozish usulubi lekin buni afzalgi interface orqali yasalgandan afzalligi ko`p emas */

let tanishtir: {
  firstName: string;
  lastName: string;
  age: number;
  jobTitle: string;
};

let ishchi: object;
tanishtir = {
  firstName: "tony",
  lastName: "montana",
  age: 44,
  jobTitle: "criminal",
};
console.log(tanishtir);

// bundan interface uslubi eng yaxshirogi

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

let natija: unknown;
natija = [1, 2, 3];

const total = (natija as number[]).reduce((a: number, b: number) => a + b, 0);
console.log("natija", total); // 6

/*n this example, we explicitly tell the TypeScript compiler that the type of the result is an array of numbers (result as number[]).
Therefore, we can call the reduce() method on the result array without any issues.*/

/* B12) Any Type => Sometimes, you may not know the type of a value because it comes from a third - party API.
In this case, you want to opt out of the type checking and allow the value to pass through the compile - time check.
To do that you can use the any type. */

function add(a: any, b: any) {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  }
  if (typeof a === "string" && typeof b === "string") {
    return a.concat(b);
  }
  throw new Error("parameter number yoki string bo`lsin");
}
console.log(add(45, 423));
console.log(add("MIT", "A12"));

/* B13) Enum Types => An enum is a group of named constant values
When to use an enum
  You should use an enum when you:
Have a small set of closely related fixed values.
And these values are known at compile time.*/

enum Month {
  Jan,
  Feb,
  Mar,
  Apr,
  May,
  Jun,
  Jul,
  Aug,
  Sep,
  Oct,
  Nov,
  Dec,
}

function isItSummer(month: Month) {
  let isSummer: boolean;
  switch (month) {
    case Month.Jun:
    case Month.Jul:
    case Month.Aug:
      isSummer = true;
      break;
    default:
      isSummer = false;
      break;
  }
  return isSummer;
}

console.log(isItSummer(Month.Jun)); // true
console.log(isItSummer(6)); // true

/*B14) Type Aliases
Intersection Types 
 The following example shows how to create a type alias for the intersection type Personal & Contact: */
type Personal = {
  name: string;
  age: number;
};

type Contact = {
  email: string;
  phone: string;
};

type Candidate = Personal & Contact;

let candidate: Candidate = {
  name: "Bruce",
  age: 24,
  email: "email@example.com",
  phone: "(000)-123-4567",
};

console.log(candidate);

// 21.dec dushanba darsdagini qaytarish

// TYPE INTERFACE

interface PersonType {
  name: string;
  age: number;
  married?: boolean; //OPTIONAL
}

const person: PersonType = {
  name: "Martin",
  age: 30,
};

console.log("person", person);

/* B15) String Literal Types => o‘zgaruvchiga faqat oldindan belgilangan aniq matn qiymatlarini qabul qilishga ruxsat beradigan type.
1. Oddiy string va String Literal farqi
Oddiy string istalgan matnni qabul qiladi: 

let status: string;


status = "error";   // 
status = "salom";   // 

/String Literal esa faqat belgilangan qiymatni qabul qiladi:


/*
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
type MyMouseEvent = "click" | "dblclick" | "mouseup" | "mousedown";

let event1: MyMouseEvent;
let event2: MyMouseEvent;
let event3: MyMouseEvent;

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
checkRole("hacker"); //  8/

/*
Muhim: String Literal Type dasturlash paytida xatolarni aniqlaydi, lekin serverga tashqaridan keladigan ma’lumotlarni avtomatik tekshirmaydi. Buning uchun runtime validation ham kerak.
5. Esda saqlash
Tushuncha	Misol	Vazifasi
String	string	Istalgan matn
Literal Type	"""admin"""	Bitta aniq qiymat
Union Type	"""admin"" \| ""user"""	Bir nechta ruxsat etilgan qiymat
Type Alias	type Role = ...	Type'ga nom berish va qayta ishlatish */

/* B16) Never Type
### `never`**&#x20;Type**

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

console.log("B1~B16 ENDED");

console.log("Control Flow Statements C1-C6 CHAPTER START");
console.log("MAVZULAR: if else, switch case ,for ,while, do while ,break");

//========.   C1  =====
// The if…else if…else statement can have one or more else if branches but only one else branch.
// misol uchun:

let discount: number;
let itemCount = 11;

if (itemCount > 0 && itemCount <= 5) {
  //If the number of items is less than or equal to 5, the discount is 5%. The statement in the if branch executes.
  discount = 5;
} else if (itemCount > 5 && itemCount <= 10) {
  // If the number of items is less than or equal to 10, the discount is 10%. The statement in the else if branch executes.
  discount = 10;
} else {
  // When the number of items is greater than 10, the discount is 15%. The statement in the else branch executes
  discount = 15;
}

console.log(`Siz ${discount}% chegirma oldingiz. `);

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

await Member.create({`
  name: "Rafael",
  age: 15,
`});

Bu safar Mongoose xato beradi, chunki yosh uchun belgilangan talab 18

import dotenv from "dotenv";

dotenv.config();

if (typeof process.env.Is_Admin === "string") {
  console.log("nega ishlayabdi?");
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
//  DI(Dependency. Injection ), MVP(Model View Presenter)

//Design Pattern: Middleware, Decorator

// TASK M: getSquareNumbers

// har bir qator analiz bilan

// Object shakli. Faqat type tekshirish uchun, JS'da yo'qoladi
interface SquareNumber {
  number: number; // property nomi: type'i
  square: number; // majburiy, unutilsa TS xato beradi
}

// arr: faqat raqamlardan iborat array qabul qiladi
// SquareNumber[]: shunday objectlardan iborat array qaytaradi
function getSquareNumbers(arr: number[]): SquareNumber[] {
  // map har bir elementni olib, yangi array yasaydi
  return arr.map((num: number): SquareNumber => {
    // raqamning o'zi va kvadratidan object yasaymiz
    return { number: num, square: num * num };
  });
}

// natijani type'i bilan saqlaymiz
const result: SquareNumber[] = getSquareNumbers([1, 2, 3]);

console.log(result);
// [ { number: 1, square: 1 }, { number: 2, square: 4 }, { number: 3, square: 9 } ]
