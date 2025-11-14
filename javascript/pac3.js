let arr1=[18,64,97,53,40,10,44,30,50,20,[10,40,30]];
// using the flat to get the new flatten array
let arr=arr1.flat(Infinity);
// console.log(arr+`  ==> the array after flattening `);
// arr.sort();

// let s=0;
// // how to sor the array 
// arr.sort((a,b)=>a-b);

// console.log(arr.length);
// console.log(arr);

// maps in array give a new array by applying fuction on eah element 
const arr2= arr.map((num)=>num *2);
console.log("console")
console.log(arr2);
const arr3=arr.filter((num)=>num%2 ==0);
console.log(arr3);