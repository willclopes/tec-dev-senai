import {Container, Header, Card, Form, Button, FilterBar, BookList, BookItem, Actions } from './styled'
import { useEffect, useState } from 'react'
import { api } from '../../services/api'


export function Main() {


  const initialForm = {
    id: '',
    title: '',
    author: '',
    year: '',
    genre: '',
    available: '1'
  }
    const [books, setBooks] = useState([])
    const [formData, setFormData] = useState(initialForm)

    const [filters, setFilters] = useState({
      author: '',
      available: ''

  })

    const fetchBooks = async () => {
      const response = await api.get('/books')
        setBooks(response.data)        
    }


    const handleInputChange = (e) => {
      const {name, value } = e.target
      setFormData((prev) => ({ ...prev, [name]: value }))
    }


    const handleSubmit = async (e) => {
      e.preventDefault()

      const dados = {
        ...formData,
        year: Number(formData.year),
        available: Number(formData.available)
      }

      if (formData.id) {
        await api.put(`/books/${formData.id}`, dados)
      }else{
        await api.post('/books', dados)

      }

      await fetchBooks()
      setFormData(initialForm)

    }


    const handleEdit = (book) => {
      setFormData({
        id: book.id,
        title: book.title,
        author: book.author,
        year: book.year,
        genre: book.genre || '',
        available: book.available
        
    })
  }


  const handleDelete = async (id) => {
    await api.delete(`/books/${id}`)
    await fetchBooks()
}

/*--------------------------------------------------------------------------*/



  const handleFilterChange = (e) => {
    const {name, value } = e.target
    setFilters((prev) => ({ ... prev, [name]: value }))
  }

  const handleFilter = async () => {
    const params = {}
  
  if (filters.author) {
    params.author = filters.author
  }

  if (filters.available) {    
    params.available = filters.available
  }

  const response = await api.get('/books/filter', { params })
    setBooks(response.data)
  }

  const handleClearFilters = async () => {
    setFilters({ author: '', available: '' })
    await fetchBooks()
  }









  

    useEffect(() => {
        fetchBooks()
    }, [])




    return (

    <Container>
      <Header>
        <h1>LibraryAPI — Gerenciador de Livros</h1>
        <p>CRUD completo conectado ao Fastify + MySQL + Testes</p>
      </Header>

    <Card>
        <Form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Título" 
            name="title"
            value={formData.title}
            onChange={handleInputChange}
          />
                    
          <input
            type="text"
            name="author"
            placeholder="Autor"
            value={formData.author}
            onChange={handleInputChange}
          />

          <input
            type="number"
            name="year"
            placeholder="Ano"
            value={formData.year}
            onChange={handleInputChange}
          />
          
          <input
            type="text"
            name="genre"
            placeholder="Gênero"
            value={formData.genre}
            onChange={handleInputChange}
          />
          
          <select
            name="available"
            value={formData.available}
            onChange={handleInputChange}
          >
            <option value="1">Disponível</option>
            <option value="0">Indisponível</option>
          </select>

          <Button type="submit">
            {formData.id ? '✎ Salvar Alterações' : '+ Cadastrar Livro'}
          </Button>
        
        {formData.id && (
          <Button
            type="button"
            $variant="secondary"
            onClick={() => setFormData(initialForm)}
          >
           ✗ Cancelar
          </Button>
      )}

      </Form>
      </Card>


        <Card>
        <FilterBar>
          <input
            type="text"
            name="author"
            placeholder="Filtrar por autor..."
            value={filters.author}
            onChange={handleFilterChange}
          />
          
          
        <select
          name="available"
          value={filters.available}
          onChange={handleFilterChange}
        >
          <option value="">Todos</option>
          <option value="true">Disponíveis</option>
          <option value="false">Indisponíveis</option>
        </select>

        <Button 
          type="button" 
          onClick={handleFilter}
          >
            ⚲ Filtrar
        </Button>

        <Button 
          type="button" 
          $variant="secondary" 
          onClick={handleClearFilters}
          >
             Limpar
        </Button>
      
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
              <Button 
                type="button" 
                $variant="secondary"
                onClick={() => handleEdit(book)}
                >
                  ✎ Editar
              </Button>
              
              
              
              
              <Button 
                type="button" 
                $variant="danger"
                onClick={() => handleDelete(book.id)}
                
                >
                  ✗ Excluir
                  
              </Button>

            </Actions>
          </BookItem>

        ))}
          
        </BookList>
        </Card>
    </Container>
       
    
    
    )
}