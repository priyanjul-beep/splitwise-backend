const pool = require("../db");
const { v4: uuidv4 } = require("uuid");

exports.createGroup = async (name) => {
  const id = uuidv4();
  const result = await pool.query(
    "INSERT INTO groups (id, name) VALUES ($1,$2) RETURNING *",
    [id, name]
  );
  return result.rows[0];
};

exports.addUserToGroup = async (groupId, userId) => {
  await pool.query(
    "INSERT INTO group_members (group_id, user_id) VALUES ($1,$2)",
    [groupId, userId]
  );
};
