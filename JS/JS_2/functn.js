function sunstone (batch){
    console.log("Welcome to 100% placed " + batch + " batch")
        console.log(`Welcome to 100% placed ${batch} batch`)

}
sunstone(2027)

function sunstone2 (batch , course){
    console.log("Welcome to 100% placed " + batch + " " + course + " batch")
        console.log(`Welcome to 100% placed ${batch}  ${course} batch`)

}
sunstone2(2027 ,"MCA")

function name(abc){
    return abc;
}
console.log(name("skj"))


//parameter and argument 
function name(abc , age){
    return abc + age;
}
console.log(name("skj " , 20))

// named function

const sunstone  = function (){
    console.log("Welcome to 100% placement community")
}
sunstone()


//Arrow Function 
const sunstone  = ()=> {
    console.log("Welcome to 100% placement community")
}
sunstone()

//parameter and argument 
const sunstone2  = (batch)=> {
    console.log(` Welcome to 100% placed ${batch} community`)
}
sunstone2(2027)

const sunstone2  = (course , batch)=> {
    console.log(` Welcome to 100% placed ${course}-${batch} community`)
}
sunstone2("MCA", 2027)


