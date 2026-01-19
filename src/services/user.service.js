const pool = require("../db");
const { v4: uuidv4 } = require("uuid");

exports.createUser = async ({ name, email }) => {
  const id = uuidv4();
  const result = await pool.query(
    "INSERT INTO users (id, name, email) VALUES ($1,$2,$3) RETURNING *",
    [id, name, email]
  );
  return result.rows[0];
};

exports.getUser = async (id) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [id]
  );
  return result.rows[0];
};
