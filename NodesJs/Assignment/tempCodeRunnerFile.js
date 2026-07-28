let data1 = [ 1,2,4,6,10];
let data2 = [ 24,89,90,78];


const fs = require ("fs/promises");

async function fun(){
    try{
        await fs.writeFile("MyFile1.txt" ,JSON.stringify(data2))
        await fs.writeFile("MyFile2.txt" ,JSON.stringify(data1))

        let read1 = await fs.readFile("MyFile1.txt" ,"utf-8")
        console.log(read1)
        let read2 = await fs.readFile("MyFile2.txt" ,"utf-8")
        console.log(read2)

        read1 = JSON.parse(read1);
        read2 = JSON.parse(read2);

        let data3 = [...read1, ...read2];
        console.log(data3);

        await fs.writeFile("MyFile4.txt" ,JSON.stringify(data2))
        console.log("kaam ho gaya")
    }
    catch(err){
        console.log(err)
    }
}
fun()



