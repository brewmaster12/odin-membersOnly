// routes/loginRouter.js
const { Router } = require("express")
const loginRouter = Router()
const loginController = require("../controllers/loginController")

loginRouter.get("/", loginController.renderLoginForm)
loginRouter.post("/", loginController.loginPost)

module.exports = loginRouter;