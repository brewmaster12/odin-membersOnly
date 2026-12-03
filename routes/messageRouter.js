// routes/messageRouter.js
const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { ensureAdmin } = require("../middleware/auth");

const messageRouter = Router();

messageRouter.post("/:id/delete", ensureAdmin, messageController.deleteMessage);

module.exports = messageRouter;