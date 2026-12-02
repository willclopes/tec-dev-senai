import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach} from 'vitest'
import request from 'supertest'
import { orders } from './db'
import { buildApp } from '../src/app.js'

describe('GET /books (Integração)', () => {
    const app = buildApp
    
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('GET /orders', async () => {
        const response = await request(app.server).get('/orders')

        expect(response.status).toBe(200)
        expect(response.body).toEqual(orders)
    })

    it('POST /orders', async () => {
        const payload = { id: orders.length + 1, price: 399.00 }

        const response = await request(app.server).post('/orders').send(payload)
        
        expect(response.status).toBe(201)
        expect(response.body).toMatchObject(payload)
    })

    it('PUT /orders/:id retorna 404 se o id não existir', async () => {
        const response = await request(app.server).put('/orders/9999').send({ price: 500.00 })

        expect(response.status).toBe(404)
    })

    it('DELETE /orders/:id'), async () => {
        const id = orders[0].id
        
    const response = await request(app.server).delete('/orders/${id}').send({ price: 500.00 })
    expect(response.status).toBe(204)
    }




})