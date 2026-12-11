import express from 'express'

const app = express()

app.use(express.json())

let taskCounter = 0
let tasks = []

const resetTasks = () => {
    taskCounter = 0
    tasks = []
}

app.get('/tasks', (req, res) => {
    res.json(tasks)
})

app.post('/tasks', (req, res) => {
    const task = {
        id: taskCounter += 1,
        title: req.body.title,
        completed: false,
        createdAt: new Date()
    }
    tasks.push(task)
    res.status(201).json(task)
})

app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id))
    if(!task) res.status(404).json({message: 'task dont found'})
    res.status(200).json(task)
})

export {app, resetTasks}