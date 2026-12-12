import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { authFetch, clearSession, getUser } from "../auth";
import "./AdminLayout.css";


function AdminLayout() {

    const navigate = useNavigate();
    const location = useLocation();
    const user = getUser();
    const [pending, setPending] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);


    useEffect(() => {
        authFetch("/api/requests?status=pending")
            .then((res) => (res.ok ? res.json() : []))
            .then((list) => setPending(list.length))
            .catch(() => { });
    }, [location.pathname]);

    const logout = () => {
        clearSession();
        navigate("/admin/login");
    };

    const linkClass = ({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`;

    return (
        <div className="admin-shell">

            <header className="admin-topbar">

                <div className="admin-brand">
                    <img src="/logo-mark.svg" alt="" />
                    <span>
                        <b>Aureon</b><i>FT</i>
                    </span>
                    <em>ADMIN</em>
                </div>

                <button
                    className={`admin-menu-toggle ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/*invisible */}
                <div
                    className={`admin-menu ${menuOpen ? "open" : ""}`}
                    onClick={(e) => e.target.closest("a") && setMenuOpen(false)}
                >

                <nav className="admin-nav">
                    <NavLink to="/admin" end className={linkClass}>Overview</NavLink>
                    <NavLink to="/admin/cars" className={linkClass}>Car Availability</NavLink>
                    <NavLink to="/admin/requests" className={linkClass}>
                        Requests
                        {pending > 0 && <span className="admin-badge">{pending}</span>}
                    </NavLink>
                </nav>

                <div className="admin-user">
                    <span>{user?.name || user?.email}</span>
                    <button onClick={logout}>Log out</button>
                </div>

                </div>

            </header>

            <Outlet />

            <footer className="admin-footer">
                <p>© 2026 AureonFT · Admin Panel</p>
                <p>Authorized personnel only</p>
            </footer>

        </div>
    );
}

export default AdminLayout;
