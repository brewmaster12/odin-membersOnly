// routes/joinclubRouter.js
const { Router } = require("express")
const joinclubRouter = Router()
const joinclubController = require("../controllers/joinclubController")
const { ensureLoggedIn } = require("../middleware/auth")

joinclubRouter.get("/", ensureLoggedIn, joinclubController.renderPage)
joinclubRouter.post("/", ensureLoggedIn, joinclubController.joinclubPost)

module.exports = joinclubRouter;