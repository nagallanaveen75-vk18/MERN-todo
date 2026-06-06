const Todo = require("../models/Todo");


const createTodo = async (req, res) => {
    try {
        const { title } = req.body;    
        const todo =await Todo.create({ title });
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getTodos = async (req, res) => {
    try{
        const todos = await Todo.find();
        res.status(200).json(todos);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
const getTodoById = async (req, res) => {
    try{
        const todo = await Todo.findById(req.params.id);
        if(!todo){
            return res.status(404).json({message:"Todo not found"});
        }
        res.status(200).json(todo);
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

const updateTodo = async(req,res)=>{
    try{
        const todo = await Todo.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(!todo){
            return res.status(404).json({message:"Todo not found"});
        }
                res.status(200).json(todo);

    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const deleteTodo = async (req,res)=>{
    try{
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if(!todo){
            return res.status(404).json({message:"Todo not found"});
        }
        res.status(200).json({message:"Todo deleted successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
module.exports ={
    createTodo,
    getTodoById,
    getTodos,
    updateTodo,
    deleteTodo
};
