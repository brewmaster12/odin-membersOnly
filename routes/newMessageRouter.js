// routes/newMessageRouter.js
const { Router } = require("express")
const newMessageRouter = Router()
const newMessageController = require("../controllers/newMessageController.js")
const { ensureLoggedIn } = require("../middleware/auth")

newMessageRouter.get("/", ensureLoggedIn, newMessageController.renderPage)
newMessageRouter.post("/", ensureLoggedIn, newMessageController.newMessagePost)

module.exports = newMessageRouter;