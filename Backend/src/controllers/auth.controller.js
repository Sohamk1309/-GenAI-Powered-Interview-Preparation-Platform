const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")

const ONE_DAY_MS = 24 * 60 * 60 * 1000

/* the same options must be used when setting and when clearing the cookie */
function cookieOptions() {
    return {
        httpOnly: true,                                   // not readable from JavaScript
        secure: process.env.NODE_ENV === "production",    // HTTPS only on Vercel
        sameSite: "lax",
        path: "/",
    }
}

function createToken(user) {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not set. Add it to Backend/.env locally and to the Vercel project's Environment Variables.")
    }

    return jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )
}

function publicUser(user) {
    return {
        id: user._id,
        username: user.username,
        email: user.email
    }
}

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController(req, res) {

    const username = String(req.body?.username || "").trim()
    const email = String(req.body?.email || "").trim().toLowerCase()
    const password = String(req.body?.password || "")

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    if (password.length < 6) {
        return res.status(400).json({
            message: "Password must be at least 6 characters long"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ { username }, { email } ]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: isUserAlreadyExists.email === email
                ? "An account with this email already exists. Please log in."
                : "This username is already taken"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    let user
    try {
        user = await userModel.create({
            username,
            email,
            password: hash
        })
    } catch (err) {
        // Two requests at the same moment can both pass the check above
        if (err.code === 11000) {
            return res.status(400).json({
                message: "Account already exists with this email address or username"
            })
        }
        throw err
    }

    res.cookie("token", createToken(user), { ...cookieOptions(), maxAge: ONE_DAY_MS })

    res.status(201).json({
        message: "User registered successfully",
        user: publicUser(user)
    })

}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {

    const email = String(req.body?.email || "").trim().toLowerCase()
    const password = String(req.body?.password || "")

    if (!email || !password) {
        return res.status(400).json({
            message: "Please provide email and password"
        })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    res.cookie("token", createToken(user), { ...cookieOptions(), maxAge: ONE_DAY_MS })

    res.status(200).json({
        message: "User loggedIn successfully.",
        user: publicUser(user)
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token", cookieOptions())

    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res) {

    const user = await userModel.findById(req.user.id)

    if (!user) {
        res.clearCookie("token", cookieOptions())
        return res.status(401).json({
            message: "User no longer exists. Please register again."
        })
    }

    res.status(200).json({
        message: "User details fetched successfully",
        user: publicUser(user)
    })

}



module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}
