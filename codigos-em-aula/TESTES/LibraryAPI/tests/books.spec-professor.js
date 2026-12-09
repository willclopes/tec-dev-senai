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

        it('GET /books/:id - deve retornar 404 se o livro não existir', async () => {
    const response = await request(app.server).get('/books/99999')

    expect(response.status).toBe(404)
    expect(response.body).toHaveProperty('message')
  })



  it('GET /books/:id - deve retornar um livro específico (200)', async () => {
    const response = await request(app.server).get('/books/1')

    expect(response.status).toBe(200)
    expect(response.body).toMatchObject({
      id: 1,
      title: expect.any(String),
      author: expect.any(String),
      year: expect.any(Number),
      genre: expect.any(String),
      available: expect.any(Number)
    })
  })

 
    it('POST /books - deve cadastrar um livro com sucesso (201)', async () => {
    const newBook = {
        title: 'O Hobbit',
        author: 'J.R.R. Tolkien',
        year: 1937,
        genre: 'Fantasia',
        available: 1
    }

    const response = await request(app.server)
        .post('/books')
        .send(newBook)

        expect(response.status).toBe(201)
        expect(response.body).toMatchObject({
        id: expect.any(Number),
        title: 'O Hobbit',
        author: 'J.R.R. Tolkien',
        year: 1937,
        genre: 'Fantasia',
        available: 1
    })
})


    it('POST /books - deve retornar 400 se faltar campo obrigatório', async () => {
        const response = await request(app.server)
            .post('/books')
            .send({title: 'Livro sem Autor'})

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('message')

    })

    it('POST /books - deve retornar 400 se o ano for maior que o atual', async () => {
         const response = await request(app.server)
            .post('/books')
            .send({
                title: 'Livro do Futuro',
                author: 'Viajante',
                year: 2099
    })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('message')
    })


    it('PUT /books/:id - deve atualizar um livro com sucesso (200)', async () => {
    const updatedData = {
      title: 'Dom Casmurro (Edição Especial)',
      author: 'Machado de Assis',
      year: 1899,
      genre: 'Romance',
      available: 1
    }

    const response = await request(app.server)
      .put('/books/1')
      .send(updatedData)

    expect(response.status).toBe(200)
    expect(response.body).toMatchObject({
      id: 1,
      ...updatedData
    })
  })

    it('PUT /books/:id - deve retornar 400 se faltar campo obrigatório', async () => {
    const response = await request(app.server)
      .put('/books/1')
      .send({ title: 'Só o título' })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('message')
  })

  it('PUT /books/:id - deve retornar 400 se o ano for maior que o atual', async () => {
    const response = await request(app.server)
      .put('/books/1')
      .send({
        title: 'Livro do Futuro',
        author: 'Autor',
        year: 2099
      })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('message')
  })

  it('PUT /books/:id - deve retornar 404 se o livro não existir', async () => {
    const response = await request(app.server)
      .put('/books/99999')
      .send({
        title: 'Livro Inexistente',
        author: 'Autor',
        year: 2020
      })

    expect(response.status).toBe(404)
    expect(response.body).toHaveProperty('message')
  })


  it('DELETE /books/:id - deve remover um livro com sucesso (204)', async () => {
    // 1. Cria um livro só para este teste apagar
    const created = await request(app.server)
      .post('/books')
      .send({
        title: 'Livro para Deletar',
        author: 'Autor Teste',
        year: 2020
      })

      const idToDelete = created.body.id
    
      // 2. Apaga o livro recém-criado
    const response = await request(app.server)
      .delete(`/books/${idToDelete}`)

        expect(response.status).toBe(204)
  })

  it('DELETE /books/:id - deve retornar 404 se o livro não existir', async () => {
    const response = await request(app.server)
      .delete('/books/99999')

    expect(response.status).toBe(404)
    expect(response.body).toHaveProperty('message')
  })


  it('GET /books/filter?author=Machado - deve filtrar livros por autor (200)', async () => {
    const response = await request(app.server).get('/books/filter?author=Machado')

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    response.body.forEach((book) => {
      expect(book.author).toContain('Machado')
    })
  })

  it('GET /books/filter?available=true - deve filtrar livros disponíveis (200)', async () => {
    const response = await request(app.server).get('/books/filter?available=true')

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    response.body.forEach((book) => {
      expect(book.available).toBe(1)
    })
  })

  it('GET /books/filter?available=false - deve filtrar livros indisponíveis (200)', async () => {
    const response = await request(app.server).get('/books/filter?available=false')

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    response.body.forEach((book) => {
      expect(book.available).toBe(0)
    })
  })

  it('GET /books/filter?author=Machado&available=true - deve filtrar por autor e disponibilidade (200)', async () => {
    const response = await request(app.server).get('/books/filter?author=Machado&available=true')

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    response.body.forEach((book) => {
      expect(book.author).toContain('Machado')
      expect(book.available).toBe(1)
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

