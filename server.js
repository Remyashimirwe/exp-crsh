const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const app = express();
connectDB();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Mongo + express connected successfully')
});
app.use('/api/courses', require('./routes/courses'));
app.listen(process.env.PORT, () => console.log(`Server is running on port ${process.env.PORT}`));
