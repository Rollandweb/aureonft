import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { API, authFetch } from "../auth";
import "./Admin.css";

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function AdminOverview() {

    const [cars, setCars] = useState([]);
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch(`${API}/api/cars`).then((r) => (r.ok ? r.json() : [])),
            authFetch("/api/requests").then((r) => (r.ok ? r.json() : [])),
        ])
            .then(([c, r]) => {
                setCars(c);
                setRequests(r);
            })
            .finally(() => setLoading(false));
    }, []);

    const stats = useMemo(() => {
        const available = cars.filter((c) => c.availability !== false).length;
        const byType = {};
        cars.forEach((c) => (byType[c.type] = (byType[c.type] || 0) + 1));
        return { total: cars.length, available, unavailable: cars.length - available, byType };
    }, [cars]);

    const pending = requests.filter((r) => r.status === "pending");

    return (
        <main className="admin-page">

            <header className="admin-header">
                <div>
                    <p className="section-label">OVERVIEW</p>
                    <h1>
                        Welcome <span>back.</span>
                    </h1>
                    <p className="admin-sub">Here is what is happening with your fleet today.</p>
                </div>
            </header>

            <section className="admin-stats">
                <div className="admin-stat"><span>Total cars</span><strong>{stats.total}</strong></div>
                <div className="admin-stat"><span>Available</span><strong className="ok">{stats.available}</strong></div>
                <div className="admin-stat"><span>Unavailable</span><strong className="bad">{stats.unavailable}</strong></div>
                <div className="admin-stat"><span>Pending requests</span><strong>{pending.length}</strong></div>
            </section>

            <section className="admin-panel">
                <h2>Categories</h2>
                <div className="admin-chips big">
                    {Object.entries(stats.byType).map(([type, n]) => (
                        <em key={type}>{type} · {n}</em>
                    ))}
                    {!loading && stats.total === 0 && <span className="admin-sub">No cars yet.</span>}
                </div>
            </section>

            <section className="admin-panel">
                <div className="admin-panel-head">
                    <h2>Latest pending requests</h2>
                    <Link to="/admin/requests">View all →</Link>
                </div>

                {loading ? (
                    <p className="admin-empty">Loading...</p>
                ) : pending.length === 0 ? (
                    <p className="admin-empty">No pending requests right now.</p>
                ) : (
                    <ul className="admin-mini-list">
                        {pending.slice(0, 5).map((r) => (
                            <li key={r._id}>
                                <div>
                                    <strong>{r.carName}</strong>
                                    <span>{r.name} · {r.phone}</span>
                                </div>
                                <span>{fmt(r.pickupDate)} → {fmt(r.returnDate)}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

        </main>
    );
}

export default AdminOverview;
