import mysql from 'mysql2/promise'

export const db = await mysql.createConnection({
    host: "localhost",
    port: 3307,
    user:"root",
    password: "1234",
    database: "library_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    allowPublicKeyRetrieval: true

})

console.log("Conectado do MySQL")