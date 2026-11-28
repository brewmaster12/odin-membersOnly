// routes/signupRouter.js
const { Router } = require("express")
const signupRouter = Router()
const signupController = require("../controllers/signupController")

signupRouter.get("/", signupController.renderSignupForm)
signupRouter.post("/", signupController.signupPost)

module.exports = signupRouter;