import Fastify from 'fastify'
import { orders } from './db'

export const app = Fastify({
    logger: true
})


app.get('/orders', function (request, reply) {
    reply.send(orders)
})

app.post('/orders', function (request, reply) {
    orders.push(request.body)

    reply.code(201).send(orders[orders.length-1])
})

app.put('/orders/:id', function (request, reply) {
    const id = Number(request.params.id)
    const index = orders.findIndex(order => order.id === id)

    if (index === -1){
        return reply.code(404).send({ message: 'Ordem não encontrada' })
    }


     orders[index] = { ...orders[index], ...request.body, id }

    reply.code(201).send(orders[orders.length-1])
})


app.delete('/orders/:id', function (request, reply) {
    const id = Number(request.params.id)
    const index = orders.findIndex(order => order.id === id)

    if (index === -1){
        return reply.code(404).send({ message: 'Ordem não encontrada' })
    }


     orders.splice(index, 1)

    reply.code(201).send(orders[orders.length-1])
})


app.listen({ port: 3000 }, function (err, address) {
    if (err) {
        app.log.error(err)
        process.exit(1)
    }
})