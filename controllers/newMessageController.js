// controllers/newMessageController.js
const pool = require("../db/pool")
const { body, validationResult } = require("express-validator")

const renderPage = (req, res) => {
    res.render("new-message", { 
        title: "New message",
        errors: [],
        formData: {}
    })
}

const validateMessage = [
    body("title").trim().notEmpty().withMessage("Title is required")
    .isLength({ max: 255 }).withMessage("Title must be 255 characters or fewer"),
    body("body").trim().notEmpty().withMessage("Message is required")
    .isLength({ max: 1000 }).withMessage("Message must be 1000 characters or fewer"),
]

const newMessagePost = [
    validateMessage,
    async (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("new-message", {
                title: "New message",
                errors: errors.array(),
                formData: req.body,
            })
        }

        try {
            await pool.query(
            "INSERT INTO messages (user_id, title, body) VALUES ($1, $2, $3)",
            [req.user.id, req.body.title, req.body.body]
        );
        res.redirect("/");
        } catch (err) {
            next(err);
        }
    }
]

module.exports = {
    renderPage,
    newMessagePost
}