// app.js

// imports
const path = require("node:path")
const express = require("express")
const session = require("express-session")
const app = express()
const passport = require("passport")
require("./config/passport")

// import routers
const signupRouter = require("./routes/signupRouter.js")
const loginRouter = require("./routes/loginRouter.js")
const loginController = require("./controllers/loginController.js")
const joinclubRouter = require("./routes/joinclubRouter.js")
const newMessageRouter = require("./routes/newMessageRouter.js")
const indexRouter = require("./routes/indexRouter.js")
const adminRouter = require("./routes/adminRouter.js");
const messageRouter = require("./routes/messageRouter.js");

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(express.urlencoded({ extended: false }));
app.use(passport.session());


app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.isMember = !!(req.user && req.user.membership_status);
  res.locals.isAdmin = !!(req.user && req.user.is_admin);
  next();
});

// routes
app.use("/", indexRouter);
app.use("/sign-up", signupRouter);
app.use("/log-in", loginRouter);
app.get("/log-out", loginController.logout);
app.use("/join-the-club", joinclubRouter);
app.use("/new-message", newMessageRouter);
app.use("/become-admin", adminRouter)
app.use("/messages", messageRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Members Only app - listening on port ${PORT}`)
})