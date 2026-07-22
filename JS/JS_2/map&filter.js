const num= [1,2,3,4,5,6];
const doub = num .map(num=>{      // map function always creates a new array
    return num*2 ;
}) ;

console.log(num)
console.log(doub)


const ages = [10, 200, 30];

const adults = ages.filter(age => age >= 18);  // filter function always creates a new array
   
console.log(adults);




let arr = [-2 , 3 , 5 , 8 , -9]
const doub = arr.map(arr=>{
    return arr+2 ;
}) ;
console.log(doub)

const adults = doub.filter(num => num >= 2);

console.log(adults);



