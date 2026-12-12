import { beforeEach, describe, it, expect} from 'vitest'
import request from 'supertest'
import {app, resetTasks} from '../src/app.js'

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
        const expectedTask = {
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
            expect.objectContaining(expectedTask)
        )
    })
})

describe('POST /tasks', () => {
    it("creates a task and returns it with status 201", async () => {
        // Arrange
        const acceptedTask = {
            title: "Accepted Task"
        }
        const expectedTask = {
            id: expect.any(Number),
            title: acceptedTask.title,
            completed: false,
            createdAt: expect.any(String)
        }
        // Act
        const res = await request(app).post('/tasks').send(acceptedTask)
        // Assert
        expect(res.status).toBe(201)
        expect(res.body).toMatchObject(expectedTask)
    })
})

describe('GET /tasks/:id', () => {
    it('returns the task with the given id', async () => {
        // Arrange
        const createRes = await request(app).post('/tasks').send({title: "Accepted Task"})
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
        expect(res.body).toEqual({message: 'task not found'})
    })
    it.for([0, -1, 1.5, 'abc', '1abc'])('returns 400 when id is not valid (%s)', async (id) => {
        // Arrange & Act
        const res = await request(app).get(`/tasks/${id}`)
        // Assert
        expect(res.status).toBe(400)
        expect(res.body).toEqual({message:"invalid id"})
    })

})
