// controllers/loginController.js
const passport = require("passport")

const renderLoginForm = (req, res) => {
	res.render("login-form", { 
		title: "Log in"
	})
}

const loginPost = passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/log-in",
    failureMessage: true
})

const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/");
  });
};

module.exports = {
    renderLoginForm,
    loginPost,
    logout
}