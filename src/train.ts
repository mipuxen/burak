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

/* MUSTAHKMLASH: TYPESCRIPT  TUTORIAL saytidagi 
BASIC TYPElari qolganlarini o`rganib chiqaman. 
B1)  TypeScript Types
B2)  Type Annotations
B3)  Type Inference
B4)  Number Type
B5)  String Type
B6)  Boolean Type
B7)  Object Type
B8)  Array Type
B9)  Tuple Types
B10) Union Types
B11) Unknown Type
B12) Any Type
B13) Enum Types
B14) Type Aliases
B15) String Literal Types
B16) Never Type


B1)  TypeScript Types :
TypeScript inherits the built-in types from JavaScript. There are two main type categories:
Primitive types ==> string , number	, boolean, null, undefined, symbol
Object types ==> function, array, class etc. */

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

const arr: (number | string)[] = []

arr.push(387)
arr.push("jddgjh")

console.log(arr)
*/

// TypeScript union Type (any)
// Summary: In this tutorial, you will learn about TypeScript union types and how to use them to declare variables that can hold values of different types.

// Introduction to TypeScript union type
// Sometimes, you will run into a function that expects a parameter that is either a number or a string.For example:

/**/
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

/*TypeScript object Type
Summary: In this tutorial, you’ll learn about the TypeScript object type and how to use object type annotations to describe the structure of objects accurately.
Introduction to TypeScript object type 
The TypeScript object type represents all values that are not primitive types. The following are primitive types in TypeScript:


bu obyektga uni typelarini yozish usulubi lekin buni afzalgi interface orqali yasalgandan afzalligi ko`p emas*/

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
