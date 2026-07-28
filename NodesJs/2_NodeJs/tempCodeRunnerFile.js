const fs = require ("fs/promises");

/***************************Read File ************************/

// const data = fs.readFile('file.txt' , 'utf-8')
// .then((data)=>{
//     console.log(data)
// })

// .catch((err)=>{
//     console.log(err)
// })


// async function fun(){
//     try{
//         const data = await fs.readFile("file.txt" ,"utf-8")
//         console.log(data)
//     }
//     catch{
//         console.log(err)
//     }
// }
// fun()


/********************** Write File *********************/

let data1 = [ 1,2,4,6,10];
let data2 = [ 24,89,90,78];

async function fun(){
    try{
        await fs.writeFile("file.txt" ,JSON.stringify(data2))
    }
    catch{
        console.log(err)
    }
}
fun()