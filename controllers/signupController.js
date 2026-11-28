// controllers/signupController.js
const { body, validationResult } = require("express-validator")
const bcrypt = require("bcryptjs")
const pool = require("../db/pool")

const validateSignup = [
    body("first_name").trim().notEmpty().withMessage("First name is required"),
    body("last_name").trim().notEmpty().withMessage("Last name is required"),
    body("username").trim().notEmpty().withMessage("Username is required"),
    body("password").isLength({ min: 5 }).withMessage("Password must be at least 5 characters"),
    body("passwordConfirmation").custom((value, { req }) => {
        if (value !== req.body.password) {
        throw new Error("Passwords do not match");
        }
        return true;
    }),
]

const renderSignupForm = (req, res) => {
    res.render("sign-up-form", { 
        title: "Sign up",
        errors: [],
        formData: {}
    })
}

const signupPost = [
    validateSignup,
    async (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("sign-up-form", {
                title: "Sign up",
                errors: errors.array(),
                formData: req.body,
            });
        }

        try {
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            await pool.query(
                "INSERT INTO users (first_name, last_name, username, password) VALUES ($1, $2, $3, $4)",
                [req.body.first_name, req.body.last_name, req.body.username, hashedPassword]
            );
            res.redirect("/");
        } catch(err) {
            if (err.code === "23505") {
                return res.status(400).render("sign-up-form", {
                    title: "Sign up",
                    errors: [{ msg: "That username is already taken" }],
                    formData: req.body,
                })
            }
            return next(err);
        }
    }
]

module.exports = {
    renderSignupForm,
    signupPost
}