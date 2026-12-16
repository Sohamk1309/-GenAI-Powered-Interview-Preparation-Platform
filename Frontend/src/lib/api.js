import axios from "axios"

/*
 * In production the frontend and backend are served from the same Vercel
 * domain (vercel.json sends /api/* to the backend), so we call relative
 * URLs like "/api/auth/login". Locally, vite.config.js proxies /api to
 * http://localhost:3000. VITE_API_URL can override this if the backend
 * is ever hosted somewhere else.
 */
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "",
    withCredentials: true
})

/* turn any axios error into a message we can show to the user */
export function getErrorMessage(err, fallback = "Something went wrong. Please try again.") {
    if (err?.response?.data?.message) return err.response.data.message
    if (err?.message === "Network Error") return "Cannot reach the server. Check your connection and try again."
    return fallback
}
