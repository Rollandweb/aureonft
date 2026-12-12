import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API, saveSession } from "../auth";
import "./AdminLayout.css";

function AdminLogin() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const res = await fetch(`${API}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) throw new Error(data.message || "Sign in failed");

            if (data.user.role !== "admin") {
                throw new Error("This account does not have admin access");
            }

            saveSession(data.token, data.user);
            navigate("/admin");

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);
        }
    };

    return (
        <main className="admin-login-page">

            <form className="admin-login-card" onSubmit={submit}>

                <img src="/logo-mark.svg" alt="AureonFT" />

                <h1>Admin sign in</h1>
                <p>Authorized personnel only.</p>

                <label>Email address
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" />
                </label>

                <label>Password
                    <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
                </label>

                {error && <p className="admin-login-error">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Sign in"}
                </button>

            </form>

        </main>
    );
}

export default AdminLogin;
