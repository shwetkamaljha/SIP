const express = require('express'); //Import the Express library
const app = express(); // Create a server using Express and store it in the app variable.
const port = 3000; // Choose port number 3000 for the server .A port number tells the browser where the server is running on the computer.
const path = require('path')

app.use(express.static(path.join(__dirname,'public'))) // Middleware that is the method of run the public folder
app.use(express.urlencoded({extended:true})) // It converts or encod the user input into readable format

// app.get('/submit',(req , res ) => {
//     const {username , city , contact} = req.query; // req.query :-> for get method to acces the user input
//     res.send(`MyName is ${username} and my City is ${city} and PhoneNo is ${contact}`)
// })

app.post('/submit',(req , res ) => {
    const {username , city , contact} = req.body; // for post method 
    res.send(`MyName is ${username} and my City is ${city} and PhoneNo is ${contact}`)
})




app.listen(port , () =>{ // starts the server and makes it ready to accept requests on the given port.
    console.log(`Example app listening on port ${port}`)
})