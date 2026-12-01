// routes/joinclubRouter.js
const { Router } = require("express")
const joinclubRouter = Router()
const joinclubController = require("../controllers/joinclubController")

joinclubRouter.get("/", joinclubController.renderPage)
joinclubRouter.post("/", joinclubController.joinclubPost)

module.exports = joinclubRouter;