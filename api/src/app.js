import express from 'express'

const app = express()

app.get('/tasks', (req, res) => {
    
    res.json([])
})

export {app}