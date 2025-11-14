let a=0.25;
let b=4.5;
// creating the function to add the two floating number 
function adds(a,b){
    console.log(a+b);
}
adds(a,b);
if(a ==b){
    console.log("true")
}
else{
    console.log("false")
}
let s ="Abhi";
// for reversing we use split to split in the array 
let my=s.split('');
my.reverse();
// joining everythin 
let s1 = s.split('').reverse().join('');

console.log(s1.split('').reverse().join(''));