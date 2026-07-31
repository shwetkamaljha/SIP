const express = require('express');
const router = express.Router();

const {getTask , addTask , increaseTask , decreaseTask, deleteTask } = require('../controller/todosController')


router.post('/addTask' , addTask);
router.get('/todos' , getTask);
router.put('/increase' , increaseTask);
router.patch('/decrease' , decreaseTask);
router.delete('/delete' , deleteTask);

module.exports = router;






 
// router.post('/addtask', (req , res)=>{
//     let {work} = req.body; // accessing the work value by quey parameter
//     console.log(work)
//     if(work != ""){ // checking the input is not null 
//         todos.push(work);
//     }
//     res.send(todos)
// })



