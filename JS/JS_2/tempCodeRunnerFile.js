let arr = [-2 , 3 , 5 , 8 , -9]
const doub = arr .map(arr=>{
    return arr+2 ;
}) ;
console.log(doub)

const adults = doub.filter(num => num >= 2);

console.log(adults);