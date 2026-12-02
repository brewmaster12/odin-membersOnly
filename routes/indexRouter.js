// routes/indexRouter.js
const { Router } = require("express")
const indexRouter = Router()
const indexController = require("../controllers/indexController")

indexRouter.get("/", indexController.renderPage)

module.exports = indexRouter;