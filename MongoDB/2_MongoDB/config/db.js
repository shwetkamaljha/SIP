const mongoose = require('mongoose');

const connectDB = async () =>{
    try{
        const conn = await mongoose.connect("mongodb://127.0.0.1:27017/rishi")
        console.log("MongoDB connected successfully")
        console.log(`Host: ${conn.connection.host}`);
        console.log(`Database: ${conn.connection.name}`)
    }
    catch(err){
        console.log("MongoDB Connection Failed")
        console.log(err.message)
        process.exit(1)
    }
}

module.exports=connectDB