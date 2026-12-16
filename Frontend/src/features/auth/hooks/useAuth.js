import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { login, register, logout } from "../services/auth.api";
import { getErrorMessage } from "../../../lib/api";


/*
 * handleLogin / handleRegister return { ok: true } or { ok: false, message }
 * so the pages can show an error instead of silently redirecting.
 */
export const useAuth = () => {

    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }

    const { user, setUser, loading } = context

    const handleLogin = async ({ email, password }) => {
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return { ok: true }
        } catch (err) {
            return { ok: false, message: getErrorMessage(err, "Login failed. Please try again.") }
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return { ok: true }
        } catch (err) {
            return { ok: false, message: getErrorMessage(err, "Registration failed. Please try again.") }
        }
    }

    const handleLogout = async () => {
        try {
            await logout()
        } catch (err) {
            console.error(err)
        } finally {
            setUser(null)
        }
    }

    return { user, loading, handleRegister, handleLogin, handleLogout }
}
