let arr: [number, string] = [1, "ab"];

let a :string | number | null;

// function types 
function add ( a:number,b:number):void{
    console.log("it is a void function ")


}

// Interface use to give model of the anything 

// Define the base interface
interface User {
  name: string;
  email: string;
  age: number;
}

// Function that takes a User object
function myFunc(abc: User) {
  console.log(abc.age);
}

// Extend User to create Admin
interface Admin extends User {
  gender?: string; // optional property
}
console.log("a");

// Create an object of type Admin
const abc: Admin = {
  name: "DFF",
  email: "fff",
  age: 25, 
  gender: "male" // optional, can be omitted
};

// generics
function abck<T>(val: T) {
  // function body
}
abck(5);

function abigail<T>(a:T){
  console.log("")

}

class tvkaremote{
  switchoff(){
    console.log("switch off kar tv ko");
  }
}
class carkaremote{
  switchhoff(){
    console.log("swithc off kar car ke light ko ");
  }
}

// creating the instacnes 
const m=new tvkaremote();
const n=new carkaremote();


// passig  the instacnaes as argument to the 
function switchkar(device : tvkaremote | carkaremote){
  if(device instanceof tvkaremote){
    console.log("tv hai")
  }
  if(device instanceof carkaremote){
    console.log("car ka");
  }
}

// type guard 
function prints(a:string | Number){
  if(typeof a === "string"){
    console.log("type is string ");
  }
  if(typeof a === "number"){
    console.log(":it si number ")
  }

}

// finicton overloadig 

// first define the signature of the function i.e tell what one function takes and ehat it give as output 

function bajaj(a: string, b?: string | Number) {
  if (typeof a === "string") {
    console.log("string");
  }
  if (typeof a === "string" && typeof b === "number") {
    console.log("number");
  }
}