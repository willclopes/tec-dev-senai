import { db } from "../database/connection.js"

export async function getAllBooks() {
    const [books] = await db.query("SELECT * FROM books")

    return books
    
    
}

export async function createBookService({ title, author, year, genre, available}) {
    const [result] = await db.query(
        'INSERT INTO books (title, author, year, genre, available) VALUES (?, ?, ?, ?, ?)',
    [title, author, year, genre, available]
  )

    return {
    id: result.insertId,
    title,
    author,
    year,
    genre,
    available
  }
}

export async function getBookById(id) {
    const [books] = await db.query(
        'SELECT * FROM books WHERE id = ?', [id])
        return books[0] // Retorna o livro encontrado ou undefined se não existir
}

export async function updateBook(id, { title, author, year, genre, available = 1 }) {
    const [result] = await db.query(
        'UPDATE books SET title = ?, author = ?, year = ?, genre = ?, available = ? WHERE id = ?',
        [title, author, year, genre, available, id]
  )

    if (result.affectedRows === 0) {
        return null
  }

    return {
        id: Number(id),
        title,
        author,
        year,
        genre,
        available
  }
}

export async function deleteBook(id) {
  const [result] = await db.query(
    'DELETE FROM books WHERE id = ?', [id])
  return result.affectedRows > 0
}


export async function getFilteredBooks({ author, available }) {
  let query = 'SELECT * FROM books WHERE 1=1'
  const params = []

  if (author) {
    query += ' AND author LIKE ?'
    params.push(`%${author}%`)
  }

  if (available !== undefined) {
    query += ' AND available = ?'
    params.push(available === 'true' ? 1 : 0)
  }

  const [books] = await db.query(query, params)
  return books
}


