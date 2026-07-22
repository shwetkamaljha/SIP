let resume = {
    name: "Shwet" ,
    age : 22 ,
    course : "Media Capabilities",
    Year : 2,
    greet : function(){
    console.log(`Hello , This side ${this.name} , and my age is ${this.age} `)

}
}

console.log(resume)
console.log(resume.age)
console.log(resume.name)
console.log(resume["course"])
resume.greet();


//callback function : Calling a function inside another function .

//High Order Function : A higher-order function is a function that takes another function as an argument or returns a function.

// reduce() , map() , filter()  - high order function
function greet(){
    console.log("Hello")
}

function prcsUsr(calbck){
    calbck();
}
prcsUsr(greet)


// new 
function greet(){
    console.log("Hello")
}

function prcsUsr(calbck , name){
    calbck();
    return name;
}

prcsUsr(greet , "Shwet")
console.log(prcsUsr(greet , "Shwet"))

// new
function paymentSuccess(){
    console.log("Payment Successfull")
}

function paymentProcessing(amount , msg){
    console.log(`${amount} amt deducted from your account`);
    msg();
}
paymentProcessing(12000, paymentSuccess )
