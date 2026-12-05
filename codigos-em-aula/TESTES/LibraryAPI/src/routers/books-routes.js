import { addBook, listAllBooks, listBookById, editBook, removeBook, listFilteredBooks } from "../controller/books-controller.js"


export async function booksRoutes(app) {


     app.get('/', listAllBooks)
     app.get('/:id', listBookById)
     app.get('/filter', listFilteredBooks)
     app.post('/', addBook)
     app.put('/:id', editBook)
     app.delete('/:id', removeBook)
     

}