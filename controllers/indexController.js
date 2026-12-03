// controllers/indexController.js
const pool = require("../db/pool")

const renderPage = async (req, res) => {
    const { rows } = await pool.query(`
        SELECT messages.id, messages.body, messages.created_at, users.username AS username
        FROM messages
        LEFT JOIN users ON users.id = messages.user_id
        ORDER BY messages.created_at DESC
    `)
    res.render("index", { 
        title: "Index",
        rows
    })
}

module.exports = {
    renderPage
}