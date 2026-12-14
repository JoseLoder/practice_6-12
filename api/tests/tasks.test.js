import { beforeEach, describe, it, expect } from 'vitest'
import request from 'supertest'
import { app, resetTasks } from '../src/app.js'

beforeEach(resetTasks)

describe('GET /tasks', () => {
    it('returns an empty array when there are no tasks', async () => {
        // Arrange & Act
        const res = await request(app).get('/tasks')
        // Assert
        expect(res.status).toBe(200)
        expect(res.body).toEqual([])
    })
    it('returns the created tasks', async () => {
        // Arrange
        const acceptedTask = {
            title: "Accepted Task"
        }
        const expectedTitle = {
            id: expect.any(Number),
            title: acceptedTask.title,
            completed: false,
            createdAt: expect.any(String)
        }
        await request(app).post('/tasks').send(acceptedTask)
        // Act
        const res = await request(app).get('/tasks')
        // Assert
        expect(res.status).toBe(200)
        expect(res.body).toContainEqual(
            expect.objectContaining(expectedTitle)
        )
    })
})

describe('POST /tasks', () => {
    it("creates a task and returns it with status 201", async () => {
        // Arrange
        const acceptedTask = {
            title: "Accepted Task"
        }
        const expectedTitle = {
            id: expect.any(Number),
            title: acceptedTask.title,
            completed: false,
            createdAt: expect.any(String)
        }
        // Act
        const res = await request(app).post('/tasks').send(acceptedTask)
        // Assert
        expect(res.status).toBe(201)
        expect(res.body).toMatchObject(expectedTitle)
    })
    it.for([
        {},
        { title: "" },
        { title: "  " },
        { title: 123 },
        { title: null }
    ])('returns 400 when the body is not valid (%s)', async (body) => {
        // Arrange & Act
        const res = await request(app).post('/tasks').send(body)
        // Assert
        expect(res.status).toBe(400)
        expect(res.body).toEqual({ message: "invalid title" })

        const getRes = await request(app).get(`/tasks`)
        expect(getRes.status).toBe(200)
        expect(getRes.body).toEqual([])
    })
    it('trims the title before saving it', async () => {
        // Arrange
        const rawTitle = "   New Task  "
        const expectedTitle = "New Task"
        // Act
        const res = await request(app).post('/tasks').send({ title: rawTitle })
        // Assert
        expect(res.status).toBe(201)
        expect(res.body.title).toEqual(expectedTitle)

        const getRes = await request(app).get(`/tasks/${res.body.id}`)
        expect(getRes.status).toBe(200)
        expect(getRes.body.title).toEqual(expectedTitle)
    })

})

describe('GET /tasks/:id', () => {
    it('returns the task with the given id', async () => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({ title: "Accepted Task" })
        // Act
        const res = await request(app).get(`/tasks/${createRes.body.id}`)
        // Assert
        expect(res.status).toBe(200)
        expect(res.body).toEqual(createRes.body)
    })
    it.for([2, 999])('returns 404 when task %i does not exist', async (id) => {
        // Arrange & Act
        const res = await request(app).get(`/tasks/${id}`)
        //Assert
        expect(res.status).toBe(404)
        expect(res.body).toEqual({ message: 'task not found' })
    })
    it.for([0, -1, 1.5, 'abc', '1abc'])('returns 400 when id is not valid (%s)', async (id) => {
        // Arrange & Act
        const res = await request(app).get(`/tasks/${id}`)
        // Assert
        expect(res.status).toBe(400)
        expect(res.body).toEqual({ message: "invalid id" })
    })
})

describe('PUT /tasks/:id', () => {
    it('updates the task with the given id', async () => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({ title: "New Task" })
        const changes = {
            title: "Update Task",
            completed: true
        }
        const expectedTitle = {
            ...createRes.body,
            ...changes
        }
        // Act
        const res = await request(app).put(`/tasks/${createRes.body.id}`).send(changes)
        // Assert
        expect(res.status).toBe(200)
        expect(res.body).toEqual(expectedTitle)
    })
    it('persists the changes', async () => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({ title: 'New Task' })
        const changes = {
            title: 'Updated task',
            completed: true
        }
        const expectedTitle = {
            ...createRes.body,
            ...changes
        }
        // Act
        await request(app).put(`/tasks/${createRes.body.id}`).send(changes)
        // Assert
        const res = await request(app).get(`/tasks/${createRes.body.id}`)
        expect(res.body).toEqual(expectedTitle)
    })
    it.for([2, 999])('returns 404 when the task %i does not exist', async (id) => {
        // Arrange 
        await request(app).post('/tasks').send({ title: 'New Task' })
        const changes = {
            title: 'Update Task',
            completed: true
        }
        // Act
        const res = await request(app).put(`/tasks/${id}`).send(changes)
        // Assert
        expect(res.status).toBe(404)
        expect(res.body).toEqual({ message: "task not found" })
    })
    it.for([0, '1abc', -2, 'as', 1.5])('returns 400 when id is not valid (%s)', async (id) => {
        // Arrange
        await request(app).post('/tasks').send({ title: 'New Task' })
        const changes = {
            title: 'Update Task',
            completed: true
        }
        // Act
        const res = await request(app).put(`/tasks/${id}`).send(changes)
        // Assert
        expect(res.status).toBe(400)
        expect(res.body).toEqual({ message: 'invalid id' })
    })
    it.for([
        { message: "invalid title" },
        { message: "invalid title", completed: true },
        { message: "invalid title", title: "", completed: true },
        { message: "invalid title", title: "  ", completed: true },
        { message: "invalid title", title: 123, completed: true },
        { message: "invalid title", title: null, completed: true },
        { message: "invalid completed", title: 'Update Task' },
        { message: "invalid completed", title: 'Update Task', completed: "" },
        { message: "invalid completed", title: 'Update Task', completed: "  " },
        { message: "invalid completed", title: 'Update Task', completed: 123 },
        { message: "invalid completed", title: 'Update Task', completed: null },
        { message: "invalid completed", title: 'Update Task', completed: "true" }
    ])('returns 400 when the body is not valid (%s)', async ({ message, ...body }) => {
        // Arrange
        const sendTask = { title: 'New Task' }
        const createRes = await request(app).post('/tasks').send(sendTask)
        // Act
        const res = await request(app).put(`/tasks/${createRes.body.id}`).send(body)
        // Assert
        expect(res.status).toBe(400)
        expect(res.body).toEqual({ message })

        const getRes = await request(app).get(`/tasks/${createRes.body.id}`)
        expect(getRes.status).toBe(200)
        expect(getRes.body).toEqual(createRes.body)
    })
})

describe('DELETE /tasks/:id', () => {
    it('deletes the task with the given id', async () => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({ title: 'New task' })
        // Act
        const res = await request(app).delete(`/tasks/${createRes.body.id}`)
        // Assert
        expect(res.status).toBe(204)
        expect(res.body).toEqual({})
    })
    it('removes the task so it can no longer be fetched', async () => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({ title: 'New task' })
        // Act
        await request(app).delete(`/tasks/${createRes.body.id}`)
        // Assert
        const res = await request(app).get(`/tasks/${createRes.body.id}`)
        expect(res.status).toBe(404)
        expect(res.body).toEqual({ message: 'task not found' })
    })
    it.for([2, 999])('returns 404 when the task %i does not exist', async (id) => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({ title: 'New Task' })
        // Act
        const res = await request(app).delete(`/tasks/${id}`)
        // Assert
        expect(res.status).toBe(404)
        expect(res.body).toEqual({ message: 'task not found' })

        const getRes = await request(app).get(`/tasks/${createRes.body.id}`)
        expect(getRes.status).toBe(200)
        expect(getRes.body).toEqual(createRes.body)
    })
    it.for([0, '1abc', -2, 'as', 1.5])('returns 400 when id is not valid (%s)', async (id) => {
        //Arrange & Act
        const res = await request(app).delete(`/tasks/${id}`)
        // Assert
        expect(res.status).toBe(400)
        expect(res.body).toEqual({ message: 'invalid id' })
    })
})
