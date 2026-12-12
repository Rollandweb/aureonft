import { useCallback, useEffect, useState } from "react";
import { API, authFetch } from "../auth";
import "./Admin.css";

const imgSrc = (p) => (!p ? "" : p.startsWith("http") ? p : `${API}${p}`);
const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const fmtTime = (d) => new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function AdminRequests() {

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState("pending");
    const [toReject, setToReject] = useState(null);
    const [busy, setBusy] = useState(null);
    const [toast, setToast] = useState("");

    const load = useCallback(async () => {
        try {
            const res = await authFetch("/api/requests");
            if (!res.ok) throw new Error();
            setRequests(await res.json());
        } catch {
            setToast("Could not load requests");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(""), 3500);
        return () => clearTimeout(id);
    }, [toast]);

    const approve = async (r) => {
        setBusy(r._id);
        const res = await authFetch(`/api/requests/${r._id}/approve`, { method: "PATCH" });
        const data = await res.json().catch(() => ({}));
        setBusy(null);

        setToast(res.ok ? `Approved. ${r.carName} is now unavailable.` : data.message || "Could not approve");
        load();
    };

    const reject = async () => {
        const res = await authFetch(`/api/requests/${toReject._id}`, { method: "DELETE" });
        setToast(res.ok ? "Request deleted" : "Could not delete request");
        setToReject(null);
        load();
    };

    const pendingList = requests.filter((r) => r.status === "pending");
    const approvedList = requests.filter((r) => r.status === "approved");
    const shown = tab === "pending" ? pendingList : approvedList;

    return (
        <main className="admin-page">

            <header className="admin-header">
                <div>
                    <p className="section-label">REQUESTS</p>
                    <h1>
                        Rental <span>requests.</span>
                    </h1>
                    <p className="admin-sub">
                        Contact the customer by phone or email, then approve or reject.
                    </p>
                </div>
            </header>

            <div className="admin-tabs">
                <button className={tab === "pending" ? "active" : ""} onClick={() => setTab("pending")}>
                    Pending ({pendingList.length})
                </button>
                <button className={tab === "approved" ? "active" : ""} onClick={() => setTab("approved")}>
                    Approved ({approvedList.length})
                </button>
            </div>

            {loading ? (
                <p className="admin-empty">Loading requests...</p>
            ) : shown.length === 0 ? (
                <p className="admin-empty">
                    {tab === "pending" ? "No pending requests." : "No approved requests yet."}
                </p>
            ) : (
                <div className="req-list">
                    {shown.map((r) => {
                        const carMissing = !r.car;
                        const carTaken = r.car && r.car.availability === false;
                        const blocked = r.status === "pending" && (carMissing || carTaken);

                        return (
                            <article className="req-card" key={r._id}>

                                <div className="req-car">
                                    <img src={imgSrc(r.carImage)} alt="" />
                                    <div>
                                        <strong>{r.carName}</strong>
                                        <span>{r.carBrand} · ₦{r.carPrice.toLocaleString()} /day</span>
                                        <em>Sent {fmtTime(r.createdAt)}</em>
                                    </div>
                                </div>

                                <div className="req-customer">
                                    <h3>{r.name}</h3>
                                    <p><i className="fa-solid fa-phone"></i> <a href={`tel:${r.phone}`}>{r.phone}</a></p>
                                    <p><i className="fa-solid fa-envelope"></i> <a href={`mailto:${r.email}`}>{r.email}</a></p>
                                    <p><i className="fa-solid fa-calendar"></i> {fmt(r.pickupDate)} → {fmt(r.returnDate)}</p>
                                    {r.message && <p className="req-message">“{r.message}”</p>}
                                </div>

                                <div className="req-actions">
                                    {r.status === "approved" ? (
                                        <>
                                            <span className="status-pill on">Approved</span>
                                            <button className="req-btn" onClick={() => setToReject(r)}>Remove record</button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                className="req-btn approve"
                                                disabled={blocked || busy === r._id}
                                                onClick={() => approve(r)}
                                            >
                                                {busy === r._id ? "Approving..." : "Approve"}
                                            </button>
                                            <button className="req-btn reject" onClick={() => setToReject(r)}>Reject</button>
                                        </>
                                    )}
                                </div>

                                {blocked && (
                                    <p className="req-warning">
                                        <i className="fa-solid fa-triangle-exclamation"></i>{" "}
                                        {carMissing
                                            ? "This car no longer exists."
                                            : "This car is currently unavailable. Make it available again in Car Availability before approving."}
                                    </p>
                                )}

                            </article>
                        );
                    })}
                </div>
            )}

            {toReject && (
                <div className="admin-overlay" onClick={() => setToReject(null)}>
                    <div className="admin-modal small" onClick={(e) => e.stopPropagation()}>
                        <h2>{toReject.status === "approved" ? "Remove this record?" : "Reject this request?"}</h2>
                        <p className="admin-sub">
                            The request from {toReject.name} will be deleted permanently.
                            {toReject.status === "approved" && " The car's availability will not change."}
                        </p>
                        <div className="admin-modal-actions">
                            <button className="admin-btn ghost" onClick={() => setToReject(null)}>Cancel</button>
                            <button className="admin-btn danger" onClick={reject}>
                                {toReject.status === "approved" ? "Remove" : "Reject"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {toast && <div className="admin-toast">{toast}</div>}

        </main>
    );
}

export default AdminRequests;
