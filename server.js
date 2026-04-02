const express = require('express');
const app = express();
// GET ROUTE
app.get('/signup',(req,res)=>{
    res.status(500).send('we are updating our website');
})
app.listen(3000);
console.log('Server is running on port 3000');