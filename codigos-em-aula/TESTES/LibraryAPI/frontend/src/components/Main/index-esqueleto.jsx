import {Container, Header, Card, Form, Button, FilterBar, BookList, BookItem, Actions } from './styled'
import { useEffect, useState } from 'react'
import { api } from '../../services/api'


export function Main() {

    const [books, setBooks] = useState([])

    async function loadBooks(params) {
        const response = await api.get('/books')
        setBooks(response.data)        
    }

    useEffect(() => {
        loadBooks()
    }, [])




    return (

    <Container>
      <Header>
        <h1>LibraryAPI — Gerenciador de Livros</h1>
        <p>CRUD completo conectado ao Fastify + MySQL + Testes</p>
      </Header>

    <Card>
        <Form>
          <input type="text" placeholder="Título" />
          <input type="text" placeholder="Autor" />
          <input type="number" placeholder="Ano" />
          <input type="text" placeholder="Gênero" />
          <select defaultValue="1">
            <option value="1">Disponível</option>
            <option value="0">Indisponível</option>
          </select>

          <Button type="button">Cadastrar Livro</Button>
        </Form>
      </Card>


        <Card>
        <FilterBar>
          <input type="text" placeholder="Filtrar por autor..." />
          <select defaultValue="">
            <option value="">Todos</option>
            <option value="true">Disponíveis</option>
            <option value="false">Indisponíveis</option>
          </select>
          <Button type="button">Filtrar</Button>
        </FilterBar>


        <BookList>
            {books.map((book) => (
                <BookItem key={book.id} $available={Boolean(book.available)}>
            <div>
              <strong>{book.title}</strong>
              <span>

                {book.author} • {book.year} • {book.genre || 'Sem gênero'} •{' '}
                {book.available ? 'Disponível' : 'Indisponível'}

              </span>
            </div>
            <Actions>
              <Button type="button" $variant="secondary">✎ Editar</Button>
              <Button type="button" $variant="danger">✗ Excluir</Button>
            </Actions>
          </BookItem>

        ))}
          
        </BookList>
        </Card>
    </Container>
       
    
    
    )
}