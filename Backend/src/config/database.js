const mongoose = require("mongoose")

// Reuse one connection across requests. On Vercel each function instance
// stays warm for a while, so we must not open a new connection per request.
let connectionPromise = null

async function connectToDB() {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not set. Add it to Backend/.env locally and to the Vercel project's Environment Variables.")
    }

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
            .then((conn) => {
                console.log("Connected to Database")
                return conn
            })
            .catch((err) => {
                // Allow the next request to retry instead of caching the failure
                connectionPromise = null
                throw err
            })
    }

    return connectionPromise
}

module.exports = connectToDB
