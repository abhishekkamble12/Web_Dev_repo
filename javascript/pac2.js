// // iifs
// (function(name){
//     console.log(name);
// })("abhi");

// pasing the func as the argument 
// creating a func
function func1(callbacks){
    console.log("function has been passed as argument");
    // calling the function which has been passed 
    name="abhishek kamble";

    callbacks(name)
}
// creating the dummay function
function demo(name){
    console.log(
`who is  the best coder in the world ${name}`
    );
}
// caling the main function func1
// passing the demo function as argument
func1(demo);