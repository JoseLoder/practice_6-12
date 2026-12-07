import {describe, it, expect} from 'vitest'
import request from 'supertest'
import {app} from '../src/app.js'

describe('GET /tasks', () => {
    it('returns an empty array when there are no tasks', async () => {
        // Arrange & Act
        const res = await request(app).get('/tasks')
        // Assert
        expect(res.status).toBe(200)
        expect(res.body).toEqual([])
    })
})