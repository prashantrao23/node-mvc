const express = require('express');
const connect_DB = require('./config/db');
const logger = require('./middleware/logger')

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

const userRouter = require('./routes/user');

connect_DB();

app.use(logger);

app.use('/api/users', userRouter);

app.listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000")
})