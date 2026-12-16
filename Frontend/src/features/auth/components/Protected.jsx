import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'
import "../auth.form.scss"

const Protected = ({ children }) => {
    const { loading, user } = useAuth()

    if (loading) {
        return <div className="auth-loading"><span className="spinner" /></div>
    }

    if (!user) {
        return <Navigate to={'/login'} replace />
    }

    return children
}

export default Protected
