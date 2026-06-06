const express = require('express');
const cors = require('cors');
const dotenv=require('dotenv')
const connectDB = require('./config/db.js');
const todoModel = require("./models/Todo.js");
const todoRoutes = require("./routes/todoRoutes.js");
const todoController=require('./controllers/todoController.js')


dotenv.config();


connectDB();


const app =express();


//middleware
app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);


app.get('/',(req,res)=>{
    res.send("hello ")
})

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`server is runnning at ${PORT}`);
})