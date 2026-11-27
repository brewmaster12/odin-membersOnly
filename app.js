// app.js
const path = require("node:path")
const express = require("express")
const session = require("express-session")
const passport = require("passport")
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs")
const app = express()
const pool = require("./pool")

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));



const PORT = process.env.PORT || 3000;
app.listen(PORT, (errpr) => {
    if (error) {
        throw error;
    }
    console.log(`Members Only app - listening on port ${PORT}`)
})