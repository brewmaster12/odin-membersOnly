// controllers/joinclubController.js
const pool = require("../db/pool")

const renderPage = (req, res) => {
    res.render("join-the-club", { 
        title: "Join the club"
    })
}

const joinclubPost = async (req, res, next) => {
    try {
        if (req.body.passcode !== process.env.CLUB_PASSCODE) {
            return res.status(400).render("join-the-club", {
                title: "Join the club",
                errors: [{ msg: "Wrong passcode"}],

            })
        }

        await pool.query(
            "UPDATE users SET membership_status = TRUE WHERE id = $1",
            [req.user.id]
        );
        res.redirect("/");
    } catch (err) {
        next(err);
    }
}

module.exports = {
    renderPage,
    joinclubPost
}