//reduce() is a JavaScript array method that is used to combine all the elements of an array into a single value,
//  such as a sum, average, maximum, minimum, object, or string.

const nums = [10 , 20 , 30];
const sum = nums.reduce (
    (acc , curr) =>
    {
        return acc + curr 
    } , 0
)
console.log(sum)

const cart = [{price : 500} , { price: 1000 }];
const total = cart.reduce (
    (sum , item) =>
    {
        return sum + item.price 
    } , 0
)
console.log(total)


//example

let users = [
    { id: 1, name: "Alice", age: 28, mnthSPend: 150 },
    { id: 2, name: "Rohan", age: 22, mnthSPend: 100 },
    { id: 3, name: "Swn", age: 30, mnthSPend: 250 },
        { id: 4, name: "Shw", age: 30, mnthSPend: 500 }

];

const age = users.filter(user => user.age>23);
console.log(age);

const cost = age.map(s=> s.mnthSPend + 50)
console.log(cost);


const total = cost.reduce((acc , curr) => acc + curr )
console.log(total);

const t = users.filter(user => user.age > 23 )
                 .map (s=> s.mnthSPend +50 )
                 .reduce((acc , curr) => acc + curr)
console.log(t)


const input = [1,-4,12,0,-3,29,-150]
let sum =0;
for(let i =0 ;i<= input.length ; i++)
{
     if(input[i]> 0){
      sum = sum + input[i]
     }
}
console.log(sum)

const input = [1,-4,12,0,-3,29,-150]
const t = input.filter(i => i > 0)
                 .reduce((acc , i) => acc + i )
console.log(t)

const students = [
    { name : "Alice" , scores : [90 , 80 , 92]},
     { name : "Bob" , scores : [75 , 80 , 85]},
      { name : "CHarlie" , scores : [90 , 85 , 85]},
       { name : "Jack" , scores : [100 , 100 , 100]},
]

const stdavg =  students.map(student => 
{
    const sum = student.scores.reduce((acc , score ) => acc + score );
    return { name : student.name , average : sum / student.scores.length };
}
);
const highperformance = stdavg.filter(student => student.average > 90);
console.log(highperformance)


