import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getMe } from "./services/auth.api";


export const AuthProvider = ({ children }) => {

    const [ user, setUser ] = useState(null)
    // true only while we check (once, on app start) whether a session cookie exists
    const [ loading, setLoading ] = useState(true)

    useEffect(() => {
        let cancelled = false

        getMe()
            .then((data) => { if (!cancelled) setUser(data.user) })
            .catch(() => { if (!cancelled) setUser(null) })
            .finally(() => { if (!cancelled) setLoading(false) })

        return () => { cancelled = true }
    }, [])

    return (
        <AuthContext.Provider value={{ user, setUser, loading }} >
            {children}
        </AuthContext.Provider>
    )
}
