const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "priyanjul",   
  password: "",        
  database: "splitwise",
  port: 5432
});

pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("DB connection error", err);
  } else {
    console.log("PostgreSQL connected");
  }
});

module.exports = pool;
