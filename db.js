/*
Todo {
    title : string;
    description: string;
    completed:boolean 
}

*/

const mongoose = require('mongoose');
const { boolean } = require('zod');
const { describe } = require('zod/v4/core');

// Connect to MongoDB
mongoose.connect('mongodb+srv://kesh:root@cluster0.aywqmzu.mongodb.net/');

const todoSchema=mongoose.Schema({
    title:String,
    description:String,
    completed:Boolean
})

const todo=mongoose.model('todos',todoSchema)

module.exports={
    todo
}

