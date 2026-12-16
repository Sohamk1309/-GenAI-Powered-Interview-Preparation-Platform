const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")


async function authUser(req, res, next) {

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Please log in to continue."
        })
    }

    try {
        const isTokenBlacklisted = await tokenBlacklistModel.findOne({ token })

        if (isTokenBlacklisted) {
            return res.status(401).json({
                message: "Your session has ended. Please log in again."
            })
        }

        req.user = jwt.verify(token, process.env.JWT_SECRET)

        next()

    } catch (err) {
        return res.status(401).json({
            message: "Your session is invalid or expired. Please log in again."
        })
    }

}


module.exports = { authUser }
