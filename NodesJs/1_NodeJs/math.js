// function add(a , b){
//    return a+b;
// }

// function sub (a , b){
//    return a-b;
// }

// const div = ((a,b)=>{
//     return a/b;
// })
// const mul = ((a,b)=>{
//     return a*b;
// })

//In this condition when we export functions one by one then only last function will exported.
// module.exports = add;
// module.exports = sub;


//Method to export function 
// module.exports = {add ,sub}
//Another method to export more than one function
// export {add , sub }
// export {div ,mul}

// export {add , sub , div , mul}


//This is the method where we can export function with definition
module.exports.add = (a,b) =>{
   return a+b;
}

module.exports.sub = (a,b) =>{
   return a-b;
}

