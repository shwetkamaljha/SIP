const fs = require('fs');
// // console.log(__dirname) // It gives the path of current directory

// // console.log("filename" , __filename) //It gives the path of current file


// /****************************************Write File***********************************/

// let data = {
//     betch : 24 ,
//     course : "BCA" ,
//     date : Date.now()

// }
// // Synchronous 
// fs.writeFileSync("file.txt" , "Jishan dhyaan de lo");

// //Asynchronous
// fs.writeFile("file1.txt" ,JSON.stringify(data) , (err) => {
//         if(err){
//             console.log(err)
//             return ;
//         }
//         console.log("file created")
// })


/************************* Read File **************************/
//Synchronous
// console.log("Starting")
// const data1 = fs.readFileSync('file.txt' , 'utf8'); //utf8 : -It converts data iinto readable format.
// console.log(data1)
// console.log("mid")
// console.log("ending")


//Asynchronous

// console.log("Starting")
// fs.readFile('file1.txt' , 'utf8' , (error , data)=>{
//     if(error){
//         console.log(error)
//         return;
//     }
//     else{
//         console.log(data)
//     }
// }); //utf8 : -It converts data iinto readable format.
// console.log("mid")
// console.log("ending")


//Append 
// fs.appendFileSync("file.txt" , "\nNew LIne Added");

// //Delete File
// fs.unlinkSync("file.txt")

//Create Directory 
fs.mkdirSync("Students")

//Read Directory Contents 

const files = fs.readdirSync("./");
console.log(files)