console.log(process.version);
console.log(process.platform);

console.log(20+30);

// function add (a,b)
//  {
//    return a+b
//  }
// console.log(add(20,40))

// const add = require('./math')
// console.log(add(10,70))

// const sub = require('./math')
// console.log(sub(45,15))

const{add , sub } = require('./math')
console.log(add(45,90),sub(80,70))


