const express = require('express'); //Import the Express library
const app = express(); // Create a server using Express and store it in the app variable.
const port = 3000; // Choose port number 3000 for the server .A port number tells the browser where the server is running on the computer.
const path = require('path')

app.use(express.static(path.join(__dirname,'public'))) // Middleware that is the method of run the public folder

app.get('/',(req , res)=>{
    res.send("SAWAN") // Send the text "SAWAN" to the browser
})

app.get('/shwet/state',(req , res)=>{
    res.send("Shwet from Bihar")
})
app.get('/youtube',(req , res)=>{
    // res.sendFile(__dirname + '/public/index.html')
    res.sendFile(path.join(__dirname,'public/index.html'))
})

//Two methods of taking user request 
//1] Params

app.get('/kundan/:x' , (req , res)=>{
     res.send(`Kundan ne ${req.params.x} manwa ki video complete kr li hai`)
})

app.get('/Rishi/:x' , (req , res)=>{
     res.send(`Kundan ne ${req.params.x} nhi liya`)
})

//2} query Parameter

app.get('/Sawan' , (req , res)=>{
    const x = req.query.x
    res.send(`Sawan bhai ${x}  se ho tum `)
})

app.get('/Sameer' , (req , res)=>{
    const x = req.query.y
    res.send(`Sameer bhai ${x}  se ho tum `)
})


app.listen(port , () =>{ // starts the server and makes it ready to accept requests on the given port.
    console.log(`Example app listening on port ${port}`)
})