// controllers/adminController.js
const pool = require("../db/pool");

const renderPage = (req, res) => {
  res.render("become-admin", { title: "Become admin", errors: [] });
};

const adminPost = async (req, res, next) => {
  try {
    if (req.body.passcode !== process.env.ADMIN_PASSCODE) {
      return res.status(400).render("become-admin", {
        title: "Become admin",
        errors: [{ msg: "Wrong passcode" }],
      });
    }
    // Admins can see everything, so make them a member too
    await pool.query(
      "UPDATE users SET is_admin = TRUE, membership_status = TRUE WHERE id = $1",
      [req.user.id]
    );
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

module.exports = {
    renderPage,
    adminPost
};