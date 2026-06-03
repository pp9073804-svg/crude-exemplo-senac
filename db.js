const { Pool } = require('pg');

// PGHOST="localhost"
// PGPORT=5433
// PGUSER="postgres"
// PGPASSWORD="123qwe"
// PGDATABASE="produtosweb"


const pool = new Pool({
  host: "localhost",
  port: 5433,
  user: "postgres",
  password: "123qwe", // deve ser string
  database: "produtosweb",
});



pool
  .connect()
  .then(() => {
    console.log(" PostgreSQL Conectado com sucesso");
  })
  .catch((err) => {
    console.log("Erro ao conectar no PostgreSQL");
    console.log(err);
  });

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
