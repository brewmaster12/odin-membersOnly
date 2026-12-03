// routes/adminRouter.js
const { Router } = require("express");
const adminController = require("../controllers/adminController");
const { ensureLoggedIn } = require("../middleware/auth");

const adminRouter = Router();

adminRouter.get("/", ensureLoggedIn, adminController.renderPage);
adminRouter.post("/", ensureLoggedIn, adminController.adminPost);

module.exports = adminRouter;