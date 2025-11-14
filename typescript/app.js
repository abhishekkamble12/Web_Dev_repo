var arr = [1, "ab"];
var a;
// function types 
function add(a, b) {
    console.log("it is a void function ");
}
// Function that takes a User object
function myFunc(abc) {
    console.log(abc.age);
}
console.log("a");
// Create an object of type Admin
var abc = {
    name: "DFF",
    email: "fff",
    age: 25,
    gender: "male" // optional, can be omitted
};
// generics
function abck(val) {
    // function body
}
abck(5);
function abigail(a) {
    console.log("");
}
var tvkaremote = /** @class */ (function () {
    function tvkaremote() {
    }
    tvkaremote.prototype.switchoff = function () {
        console.log("switch off kar tv ko");
    };
    return tvkaremote;
}());
var carkaremote = /** @class */ (function () {
    function carkaremote() {
    }
    carkaremote.prototype.switchhoff = function () {
        console.log("swithc off kar car ke light ko ");
    };
    return carkaremote;
}());
// creating the instacnes 
var m = new tvkaremote();
var n = new carkaremote();
// passig  the instacnaes as argument to the 
function switchkar(device) {
    if (device instanceof tvkaremote) {
        console.log("tv hai");
    }
    if (device instanceof carkaremote) {
        console.log("car ka");
    }
}
// type guard 
function prints(a) {
    if (typeof a === "string") {
        console.log("type is string ");
    }
    if (typeof a === "number") {
        console.log(":it si number ");
    }
}
// finicton overloadig 
// first define the signature of the function i.e tell what one function takes and ehat it give as output 
function bajaj(a, b) {
    if (typeof a === "string") {
        console.log("string");
    }
    if (typeof a === "string" && typeof b === "number") {
        console.log("number");
    }
}
