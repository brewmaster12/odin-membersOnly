// routes/indexRouter.js
const { Router } = require("express")
const indexRouter = Router()
const indexController = require("../controllers/indexController")
const { ensureLoggedIn } = require("../middleware/auth")

indexRouter.get("/", indexController.renderPage)

module.exports = indexRouter;