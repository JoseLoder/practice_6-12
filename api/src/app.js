import express from 'express'

const app = express()

app.use(express.json())

let taskCounter = 0

app.get('/tasks', (req, res) => {
    res.json([])
})

app.post('/tasks', (req, res) => {
    const task = {
        id: taskCounter += 1,
        title: req.body.title,
        completed: false,
        createdAt: new Date()
    }
    
    res.status(201).json(task)
})

export {app}