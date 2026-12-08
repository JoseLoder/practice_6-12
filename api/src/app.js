import express from 'express'

const app = express()

app.use(express.json())

app.get('/tasks', (req, res) => {
    res.json([])
})

app.post('/tasks', (req, res) => {
    const task = {
        id: Math.random() * 10000,
        title: req.body.title,
        completed: false,
        createdAt: new Date()
    }
    res.status(201).json(task)
})

export {app}