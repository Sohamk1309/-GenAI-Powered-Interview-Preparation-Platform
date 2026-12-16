import React, { useState } from 'react'
import { useNavigate, Link, Navigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'

const Login = () => {

    const { user, loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")
    const [ submitting, setSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSubmitting(true)

        const result = await handleLogin({ email, password })

        setSubmitting(false)

        if (result.ok) {
            navigate('/', { replace: true })
        } else {
            setError(result.message)
        }
    }

    if (loading) {
        return <div className="auth-loading"><span className="spinner" /></div>
    }

    // already logged in → go straight to the app
    if (user) {
        return <Navigate to="/" replace />
    }

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Log in to continue your interview preparation."
            footer={<>Don't have an account? <Link to="/register">Create one</Link></>}
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                <FormField
                    id="email" label="Email" type="email"
                    placeholder="you@example.com" autoComplete="email" required
                    value={email} onChange={(e) => setEmail(e.target.value)}
                />
                <FormField
                    id="password" label="Password" type="password"
                    placeholder="Enter your password" autoComplete="current-password" required
                    value={password} onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="form-error" role="alert">{error}</p>}

                <button className="auth-submit" type="submit" disabled={submitting}>
                    {submitting ? <><span className="spinner spinner--sm" /> Logging in…</> : "Log in"}
                </button>
            </form>
        </AuthLayout>
    )
}

export default Login
