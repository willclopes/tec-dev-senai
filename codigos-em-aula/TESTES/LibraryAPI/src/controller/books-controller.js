import { getAllBooks, createBookService, getBookById, updateBook, deleteBook, getFilteredBooks } from "../services/books-services.js"


export async function listAllBooks(req, res) {
    const books = await getAllBooks()
    res.code(200).send(books)
}


export async function addBook(req, res) {
    const { title, author, year, genre, available } = req.body

    //  Regra 1 do negocio: Campos obrigatórios (também barra string vazia "")
    if (!title?.trim() || !author?.trim() || !year) {
        return res.code(400).send({
      message: 'Os campos title, author e year são obrigatórios.'
    })
  }

    // Regra 3: Ano não pode ser maior que o ano atual
    const currentYear = new Date().getFullYear()
    if (year > currentYear) {
        return res.code(400).send({
            message: `O campo year não pode ser maior que ${currentYear}.`
    })
  }

    const newBook = await createBookService({ title, author, year, genre, available })
    return res.code(201).send(newBook)
}

export async function listBookById(req, res) {
    const { id } = req.params
    const book = await getBookById(id)

    if (!book){
        return res.code(404).send({ message: 'Livro não encontrado.' })
    }
    return res.code(200).send(book)
}

export async function editBook(req, res) {
    const { id } = req.params
    const { title, author, year, genre, available } = req.body
   
// Regra 1: Campos obrigatórios
    if (!title?.trim() || !author?.trim() || !year) {
        return res.code(400).send({
        message: 'Os campos title, author e year são obrigatórios.'
        })
    }

  // Regra 3: Ano não pode ser maior que o ano atual
    const currentYear = new Date().getFullYear()
    if (year > currentYear) {
        return res.code(400).send({
        message: `O campo year não pode ser maior que ${currentYear}.`
        })
    }

    const updatedBook = await updateBook(id, { title, author, year, genre, available })

    // Regra 2: Recurso inexistente
  if (!updatedBook) {
    return res.code(404).send({ message: 'Livro não encontrado.' })
  }

  return res.code(200).send(updatedBook)
}

export async function removeBook(req, res) {
    const { id } = req.params
    const deleted = await deleteBook(id)

    if (!deleted) {
        return res.code(404).send({ message: 'Livro não encontrado.' })
    }

    return res.code(204).send()
}
    
export async function listFilteredBooks(req, res) {
  const { author, available } = req.query
  const books = await getFilteredBooks({ author, available })
  return res.code(200).send(books)
}