const express = require('express');
const app = express();
// GET ROUTE
const user = {
    username:'Remy',
    password:'Ashimirwe@123'
}
app.get('/signup',(req,res)=>{
    res.status(500).send('we are updating our website');
})
app.put('/signin',(req,res)=>{
    user.username = "Tonny";
    res.json(user);
})
app.listen(3000, () => console.log('Server is running on port 3000'));