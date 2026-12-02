import Database from 'better-sqlite3';
 
// O arquivo biblioteca.db será criado na raiz do projeto,
// caso ainda não exista.
const db = new Database('biblioteca.db');
 
db.exec(`
  CREATE TABLE IF NOT EXISTS livros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    ano_publicacao INTEGRE NOT NULL,
    quantidade INTEGRE NOT NULL
  );
`);
 
console.log('Banco de dados da biblioteca conectado!');
export default db;



