import express from 'express'

const app = express()

app.use(express.json())

let taskCounter = 0
let tasks = []

const resetTasks = () => {
    taskCounter = 0
    tasks = []
}

const validateId = (req, res, next) => {
    const id = Number(req.params.id)

    if (
        id < 1 ||
        !Number.isInteger(id)
    ) {
        return res.status(400).json({ message: "invalid id" })
    }

    req.taskId = id
    next()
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

app.get('/tasks/:id', validateId, (req, res) => {
    const task = tasks.find(t => t.id === req.taskId)
    if (!task) return res.status(404).json({ message: 'task not found' })

    res.json(task)
})

app.put('/tasks/:id', validateId, (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === req.taskId)
    if (taskIndex === -1) return res.status(404).json({ message: 'task not found' })

    const task = {
        ...tasks[taskIndex],
        title: req.body.title,
        completed: req.body.completed
    }

    tasks[taskIndex] = task
    res.json(tasks[taskIndex])
})

app.delete('/tasks/:id', validateId, (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === req.taskId)
    if(taskIndex === -1) return res.status(404).json({message: 'task not found'})

    tasks.splice(taskIndex, 1)
    res.status(204).end()
})


export { app, resetTasks }