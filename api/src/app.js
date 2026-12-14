import express from 'express'
import { validateCompleted, validateId, validateTitle } from './middlewares/validate.middleware.js'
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

app.post('/tasks', validateTitle, (req, res) => {

    const task = {
        id: taskCounter += 1,
        title: req.title,
        completed: false,
        createdAt: new Date()
    }
    tasks.push(task)
    res.status(201).json(task)
})

app.get('/tasks/:id', validateId, (req, res) => {
    const task = tasks.find(t => t.id === req.taskId)
    if (!task) return res.status(404).json({ message: 'task not found' })

    res.json(task)
})

app.put('/tasks/:id', validateId, validateTitle, validateCompleted, (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === req.taskId)
    if (taskIndex === -1) return res.status(404).json({ message: 'task not found' })

    const task = {
        ...tasks[taskIndex],
        title: req.title,
        completed: req.completed
    }

    tasks[taskIndex] = task
    res.json(tasks[taskIndex])
})

app.delete('/tasks/:id', validateId, (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === req.taskId)
    if (taskIndex === -1) return res.status(404).json({ message: 'task not found' })

    tasks.splice(taskIndex, 1)
    res.status(204).end()
})


export { app, resetTasks }