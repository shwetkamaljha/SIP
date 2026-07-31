const express = require('express'); //Import the Express library
const app = express(); // Create a server using Express and store it in the app variable.
const port = 8000; // Choose port number 3000 for the server .A port number tells the browser where the server is running on the computer.
const path = require('path')

app.use(express.static(path.join(__dirname,'public'))) // Middleware that is the method of run the public folder

app.get('/',(req , res)=>{
    res.send("SAWAN") // Send the text "SAWAN" to the browser
})




app.get('/MyName/:x' , (req , res)=>{
     res.send(`My Name is ${req.params.x} from BGP Bihar`)
})

app.get('/Sameer' , (req , res)=>{
    const x = req.query.y
    res.send(`Sameer bhai ${x}  se ho app `)
})

app.listen(port , () =>{ // starts the server and makes it ready to accept requests on the given port.
    console.log(`Example app listening on port ${port}`)
})