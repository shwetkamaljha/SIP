const express = require('express'); //Import the Express library
const app = express(); // Create a server using Express and store it in the app variable.
const port = 3000; // Choose port number 3000 for the server .A port number tells the browser where the server is running on the computer.
const path = require('path')

app.use(express.static(path.join(__dirname,'public'))) // Middleware that is the method of run the public folder
app.use(express.urlencoded({extended:true})) // It converts or encod the user input into readable format
app.use(express.json())

let todos = [ "dancing" , "drinking"];

app.get('/addtask', (req , res)=>{
    let {work} = req.query; // accessing the work value by quey parameter
    console.log(work)
    if(work != ""){ // checking the input is not null 
        todos.push(work);
    }
    res.send(todos)
})

app.get('/todos', (req, res) => {
    res.send(todos);
})

app.get('/increase', (req, res) => {
    let {work} = req.query;
    console.log(work);
    let idx = todos.indexOf(work);
    console.log(idx);
    if(idx > 0 && idx < todos.length) {
        let temp = todos[idx];
        todos[idx] = todos[idx-1];
        todos[idx-1] = temp;
    }
    res.send(todos);
})

app.get('/decrease', (req, res) => {
    let {work} = req.query;
    console.log(work);
    let idx = todos.indexOf(work);
    console.log(idx);
    if(idx >= 0 && idx < todos.length - 1) {
        let temp = todos[idx];
        todos[idx] = todos[idx+1];
        todos[idx+1] = temp;
    }
    res.send(todos);
})

app.get('/delete', (req, res) => {
    let {work} = req.query;
    console.log(work);
    let idx = todos.indexOf(work);
    console.log(idx);
    todos.splice(idx, 1);
    res.send(todos);
})



app.listen(port , () =>{ // starts the server and makes it ready to accept requests on the given port.
    console.log(`Example app listening on port ${port}`)
})

