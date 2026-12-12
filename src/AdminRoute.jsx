import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { authFetch, clearSession, getToken } from "./auth";


function AdminRoute({ children }) {
    const [status, setStatus] = useState(getToken() ? "checking" : "denied");

    useEffect(() => {
        if (!getToken()) return;

        let active = true;

        authFetch("/api/auth/me")
            .then((res) => (res.ok ? res.json() : Promise.reject()))
            .then((data) => active && setStatus(data.user.role === "admin" ? "ok" : "denied"))
            .catch(() => {
                if (active) {
                    clearSession();
                    setStatus("denied");
                }
            });

        return () => {
            active = false;
        };
    }, []);

    if (status === "checking") {
        return <p style={{ padding: "120px 7%", color: "#777", background: "#111", minHeight: "100vh" }}>Checking access...</p>;
    }

    return status === "ok" ? children : <Navigate to="/admin/login" replace />;
}

export default AdminRoute;
