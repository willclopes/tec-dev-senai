
import {
    describe,
    it,
    expect,
    beforeAll,
    afterAll
} from 'vitest'

import request from 'supertest'
import { buildApp } from '../src/app.js'

describe('testar endpoints', () => {

    const app = buildApp()

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('GET /books', async () => {

        const response = await request(app.server)
            .get('/books')

        expect(response.status).toBe(200)


        //expect(response.body.length).toBe(10)

        // Verifica se retorna um array
        expect(response.body).toBeInstanceOf(Array)

        // Verifica a estrutura de cada livro
        response.body.forEach((book) => {

            expect(book).toHaveProperty('id')
            expect(book).toHaveProperty('title')
            expect(book).toHaveProperty('author')
            expect(book).toHaveProperty('year')
            expect(book).toHaveProperty('genre')
            expect(book).toHaveProperty('available')

        })

    })

})


/* teste de igualdade exata com toEqual().
expect(response.body).toEqual([
Isso significa que seu arquivo ainda está comparando a resposta inteira com um array contendo apenas um livro.

expect(response.body).toHaveLength(10)
expect(response.body[0]).toMatchObject({


import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach} from 'vitest'
import request from 'supertest'
import { buildApp } from '../src/app.js'

describe('testar endpoints', () => {
    const app = buildApp()

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('GET /books', async () => {
        const response = await request(app.server).get('/books')

        expect(response.status).toBe(200)
        expect(response.body).toEqual([
            {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "title": "O Senhor dos Anis",
                "author": "J.R.R. Tolkien",
                "year": 1954,
                "genre": "Aventura",
                "available": 1
            }
    ])
    })
})




*/

/*

Se quiser verificar se Dom Casmurro está na lista sem depender da posição [0], você também pode usar:
expect(response.body).toContainEqual({
  id: 1,
  title: 'Dom Casmurro',
  author: 'Machado de Assis',
  year: 1899,
  genre: 'Romance',
  available: 1
})


*/