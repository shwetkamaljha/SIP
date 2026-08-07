const express = require('express');
const app = express();
const PORT = 3000;
const path = require('path')
const cookies = require('cookies')

 app.listen(PORT, () => {
        // console.log('Mongodb is connected')
        console.log(`Server is running at: ${PORT}`);
    })