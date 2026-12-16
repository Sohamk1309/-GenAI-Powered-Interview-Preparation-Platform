require("dotenv").config()
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectToDB = require("./config/database");

const app = express();

// Vercel sits behind a proxy; needed so secure cookies work over HTTPS
app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
].filter(Boolean);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

/* make sure the database is connected before any API request is handled */
app.use("/api", async (req, res, next) => {
    try {
        await connectToDB();
        next();
    } catch (err) {
        console.error("Database connection failed:", err.message);
        res.status(503).json({ message: "Could not connect to the database. Please try again in a moment." });
    }
});

/* require all the routes here */
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

/* using all the routes here */
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

/* unknown API routes */
app.use("/api", (req, res) => {
    res.status(404).json({ message: "API route not found." });
});

/* every error ends up here, so the frontend always gets JSON with a message */
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error(err);

    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ message: "Resume file is too large. Maximum size is 3MB." });
    }

    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid id." });
    }

    res.status(err.status || 500).json({
        message: err.expose ? err.message : "Something went wrong on the server. Please try again."
    });
});

module.exports = app;
