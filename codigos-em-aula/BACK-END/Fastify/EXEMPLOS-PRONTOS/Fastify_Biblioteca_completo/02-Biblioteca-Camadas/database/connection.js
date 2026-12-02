// Aqui estão os dados de exemplo, no lugar do MySQL.
// Depois você pode trocar esta lista por uma conexão com o banco.
export const banco = { livros: [
    { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', disponivel: true, emprestadoPara: null, dataEmprestimo: null },
    { id: '2', titulo: 'O Hobbit', autor: 'J. R. R. Tolkien', disponivel: false, emprestadoPara: 'Maria', dataEmprestimo: '20/11/2026' },
    { id: '3', titulo: 'Capitães da Areia', autor: 'Jorge Amado', disponivel: true, emprestadoPara: null, dataEmprestimo: null },
    { id: '4', titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', disponivel: true, emprestadoPara: null, dataEmprestimo: null }
] }
ex