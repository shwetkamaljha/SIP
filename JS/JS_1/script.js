/* let var const

console.log("Shwet Kamal Jha")

let name = "Shwet "; // we can reassign it.
console.log(name);
 console.log(name + "2003")
 console.log(`${name}2003`)

// var fri="Rohan";
// console.log(fri);

const nm = "Shwet"; // we cannot reassign it.
console.log(nm);
// nm="Rohan"; // It gives error.


  */

let a = 10;   // block scope variable
{
    let a = 20; // let variable :- We cannot access the var variable value outside the block.
    console.log(a);
}
console.log(a);


var b =30;  // global scope variable
console.log(b);
{
    var b = 40;   // We can access it outside the block.
    console.log(b);
}
console.log(b);

const c =60;  //It is not reassigned.
console.log(c);
{
    const c = 70; // block scope we cannot access it outside the scope
    console.log(c);
}
console.log(c);


