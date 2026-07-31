const express = require('express'); //Import the Express library
const app = express(); // Create a server using Express and store it in the app variable.
const port = 3000; // Choose port number 3000 for the server .A port number tells the browser where the server is running on the computer.
const path = require('path')

app.use(express.static(path.join(__dirname,'public'))) // Middleware that is the method of run the public folder
app.use(express.urlencoded({extended:true})) // It converts or encod the user input into readable format
app.use(express.json())

const todosRoutes = require ('./routes/todosRoutes')


app.use('/api',todosRoutes)


app.listen(port , () =>{ // starts the server and makes it ready to accept requests on the given port.
    console.log(`Example app listening on port ${port}`)
})

