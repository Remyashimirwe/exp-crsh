const express = require('express');
const db = require('./config/db');
const app = express();
const router = require('./router/Students');
db()
app.use(express.json());

app.use('/api/students', router);
app.get('/', (req, res) => {
    res.send('MongoDB connection successful')
})

app.listen(process.env.PORT, () => {
    console.log(`server is running on ${process.env.PORT}`)
});