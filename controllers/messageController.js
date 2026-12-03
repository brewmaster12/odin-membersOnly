// controllers/messageController.js
const pool = require("../db/pool");

const deleteMessage = async (req, res, next) => {
  try {
    await pool.query("DELETE FROM messages WHERE id = $1", [req.params.id]);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

module.exports = { deleteMessage };