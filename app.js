require('dotenv').config();

const app = express();

const express = require('express');
const cors = require('cors');

app.use(cors());

app.use(express.json());
let todos = [
    { id: 1,task: 'finish week 4 assignment', completed: false },
    { id: 2, task: 'submit assignment', completed: true },
];

app.get('/todos', (req, res) => res.status(200).json(todos));

app.post('/todos', (req, res) => {
    const { task } = req.body;
    if (!task)req.status(400).json({ error: 'Task is required' });
    const newTodo = { id: todos.length + 1, task, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => {
        return t.id === id;
    });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.status(200).json(todo);})
;

app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    object.assign(todo, req.body);
    res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const lenbefore = todos.length;
   todos = todos.filter(t => t.id !== id);
  if (todos.length === lenbefore) return res.status(404).json({ error: 'Todo not found' });
    res.status(204).send();
});

    const PORT = process.env.PORT;

    app.listen(PORT, () => 
    {
        console.log(`Server is running on port ${PORT}`);
    })
