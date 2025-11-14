let name ="ROHIT" ;
let age =22;
console.log(age) ;
// creating a new date 
const now = new Date();
console.log(now);
console.log(now.toString())

let arr =[10,14,20,28,30];
// applying the filer here 
let arr2=arr.filter((num)=>num>10)
console.log(arr2);
// maping  
const user = {
    name :"Abhishek",
    age:18,
    email:"kakaka@gmail.com",
    rollno:18
}

const ans = user.map((users)=>({name:user.name,age:user.age}) )