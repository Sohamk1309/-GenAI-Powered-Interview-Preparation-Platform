import React, { useState } from 'react'
import { useNavigate, Link, Navigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'

const Register = () => {

    const navigate = useNavigate()
    const { user, loading, handleRegister } = useAuth()

    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")
    const [ submitting, setSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (password.length < 6) {
            setError("Password must be at least 6 characters long")
            return
        }

        setSubmitting(true)
        const result = await handleRegister({ username, email, password })
        setSubmitting(false)

        if (result.ok) {
            navigate("/", { replace: true })
        } else {
            setError(result.message)
        }
    }

    if (loading) {
        return <div className="auth-loading"><span className="spinner" /></div>
    }

    if (user) {
        return <Navigate to="/" replace />
    }

    return (
        <AuthLayout
            title="Create your account"
            subtitle="It takes less than a minute to get started."
            footer={<>Already have an account? <Link to="/login">Log in</Link></>}
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                <FormField
                    id="username" label="Username"
                    placeholder="e.g. soham_k" autoComplete="username" required
                    value={username} onChange={(e) => setUsername(e.target.value)}
                />
                <FormField
                    id="email" label="Email" type="email"
                    placeholder="you@example.com" autoComplete="email" required
                    value={email} onChange={(e) => setEmail(e.target.value)}
                />
                <FormField
                    id="password" label="Password" type="password"
                    placeholder="Create a password" autoComplete="new-password" minLength={6} required
                    hint="At least 6 characters"
                    value={password} onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="form-error" role="alert">{error}</p>}

                <button className="auth-submit" type="submit" disabled={submitting}>
                    {submitting ? <><span className="spinner spinner--sm" /> Creating account…</> : "Create account"}
                </button>
            </form>
        </AuthLayout>
    )
}

export default Register
