//Function Hoisting :- Function Hoisting means a function can be used before its declaration because JavaScript moves the function declaration to the top.
greet()
function greet() {
    console.log("hello")
}


//let and const doesnot support Hoisting
console.log(age)
let age = 20 ;
//Result Reference Error

console.log(name);
var name= "Sameer";
//for var keyword output is undefined
//Declartion is hoisted but the value assignment is not 


//Closure  : - A closure in JavaScript is a function that remembers the variables from its outer (lexical) scope even after the outer function has finished executing.

function outer(){
    let x=1;
    console.log(x)
    function inner(){
        x++
        console.log(x)
    }
    return inner;
}
const ans=outer();
ans()
ans()
ans()


//Another Example Of Closure

function grandFather (){
    var x =1;
    return function parent (){
        x++;
        return function child(){
            x++;
            console.log(x)
        }
    }
}

const ans = grandFather();
const ans1 = ans()
ans1()
ans1()
ans1()

