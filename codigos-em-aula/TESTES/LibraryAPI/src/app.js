import Fastify from 'fastify'
import cors from '@fastify/cors'
import { booksRoutes } from './routers/books-routes.js'

export function buildApp(){
    const app = Fastify({logger: true})

    app.register(cors, {
        origin: '*',
         methods: ['GET', 'POST', 'PUT', 'DELETE']
    })
    
    app.register(booksRoutes, {prefix: '/books'})
   
    return app
}