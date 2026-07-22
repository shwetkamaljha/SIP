//JS Behave as Asynchronously

console.log("Morning")
console.log("Evening")
console.log("Night")

setTimeout(()=>{
    console.log("Shwet Padh Lo")

} ,3000)

setTimeout(()=>{
    console.log("Han Bhai")

} ,1000)

// Another Example 

console.log("Morning")
console.log("Evening")
console.log("Night")

setTimeout(()=>{
    console.log("Shwet Padh Lo")

} ,3000)

setTimeout(()=>{
    console.log("Han Bhai")

} ,1000)

  let count = 10 ;
    let time = setInterval( () => {
        console.log(count + ": - Bhago Bam Foot Gya");
        count --;
        if(count < 0){
            clearInterval(time);
        }
    } , 1000)
