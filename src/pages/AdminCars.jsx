import { useCallback, useEffect, useMemo, useState } from "react";
import { API, authFetch } from "../auth";
import "./Admin.css";

const TYPES = ["Sedan", "SUV", "Coupe", "Hatchback", "Luxury", "Electric", "Hybrid"];
const TRANSMISSIONS = ["Automatic", "Manual"];
const FUELS = ["Petrol", "Diesel", "Electric", "Hybrid"];

const EMPTY = {
    name: "",
    brand: "",
    type: "SUV",
    price: "",
    seats: "5",
    transmission: "Automatic",
    fuel: "Petrol",
    year: String(new Date().getFullYear()),
    description: "",
    features: "",
    availability: true,
};

const imgSrc = (p) => (!p ? "" : p.startsWith("http") ? p : `${API}${p}`);

function AdminCars() {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const [editing, setEditing] = useState(null); // null | "new" | a car
    const [form, setForm] = useState(EMPTY);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");

    const [toDelete, setToDelete] = useState(null);
    const [toast, setToast] = useState("");


    const loadCars = useCallback(async () => {
        try {
            const res = await fetch(`${API}/api/cars`);
            if (!res.ok) throw new Error();
            setCars(await res.json());
        } catch {
            setToast("Could not load cars. Is the backend running?");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCars();
    }, [loadCars]);

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(""), 3200);
        return () => clearTimeout(id);
    }, [toast]);



    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();

        return cars.filter((c) => {
            const isAvailable = c.availability !== false;

            if (typeFilter !== "All" && c.type !== typeFilter) return false;
            if (statusFilter === "Available" && !isAvailable) return false;
            if (statusFilter === "Unavailable" && isAvailable) return false;

            return !q || `${c.name} ${c.brand} ${c.type}`.toLowerCase().includes(q);
        });
    }, [cars, search, typeFilter, statusFilter]);



    const openAdd = () => {
        setForm(EMPTY);
        setFile(null);
        setPreview("");
        setFormError("");
        setEditing("new");
    };

    const openEdit = (car) => {
        setForm({
            name: car.name,
            brand: car.brand,
            type: car.type,
            price: String(car.price),
            seats: String(car.seats),
            transmission: car.transmission,
            fuel: car.fuel,
            year: String(car.year),
            description: car.description,
            features: (car.features || []).join(", "),
            availability: car.availability !== false,
        });
        setFile(null);
        setPreview(imgSrc(car.image));
        setFormError("");
        setEditing(car);
    };

    const closeForm = () => !saving && setEditing(null);

    const setField = (key) => (e) =>
        setForm({ ...form, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

    const pickFile = (e) => {
        const chosen = e.target.files[0];
        if (!chosen) return;
        setFile(chosen);
        setPreview(URL.createObjectURL(chosen));
    };

    const saveCar = async (e) => {
        e.preventDefault();

        const isNew = editing === "new";

        if (isNew && !file) {
            setFormError("Please choose a car image.");
            return;
        }

        const body = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            body.append(
                key,
                key === "features"
                    ? JSON.stringify(value.split(",").map((s) => s.trim()).filter(Boolean))
                    : String(value)
            );
        });
        if (file) body.append("image", file);

        setSaving(true);
        setFormError("");

        try {
            const res = await authFetch(isNew ? "/api/cars" : `/api/cars/${editing._id}`, {
                method: isNew ? "POST" : "PUT",
                body,
            });
            const data = await res.json().catch(() => ({}));

            if (!res.ok) throw new Error(data.message || "Could not save car");

            setEditing(null);
            setToast(isNew ? "Car added" : "Car updated");
            loadCars();
        } catch (err) {
            setFormError(err.message);
        } finally {
            setSaving(false);
        }
    };



    const toggleAvailability = async (car) => {
        const next = car.availability === false;

        setCars((list) => list.map((c) => (c._id === car._id ? { ...c, availability: next } : c)));

        const res = await authFetch(`/api/cars/${car._id}/availability`, {
            method: "PATCH",
            body: JSON.stringify({ availability: next }),
        });

        if (!res.ok) {
            setCars((list) => list.map((c) => (c._id === car._id ? { ...c, availability: !next } : c)));
            setToast("Could not update availability");
        }
    };

    const deleteCar = async () => {
        const res = await authFetch(`/api/cars/${toDelete._id}`, { method: "DELETE" });

        if (res.ok) {
            setToast(`${toDelete.name} deleted`);
            loadCars();
        } else {
            setToast("Could not delete car");
        }
        setToDelete(null);
    };

    return (
        <main className="admin-page">

            <header className="admin-header">
                <div>
                    <p className="section-label">CAR AVAILABILITY</p>
                    <h1>
                        Your <span>fleet.</span>
                    </h1>
                    <p className="admin-sub">
                        Every car, available or not. Click a status to switch it.
                    </p>
                </div>

                <div className="admin-header-actions">
                    <button className="admin-btn primary" onClick={openAdd}>
                        <i className="fa-solid fa-plus"></i> Add car
                    </button>
                </div>
            </header>


            {/* Search + filters */}
            <section className="admin-toolbar">
                <input
                    type="search"
                    placeholder="Search by name, brand or type"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                    <option value="All">All categories</option>
                    {TYPES.map((t) => (
                        <option key={t}>{t}</option>
                    ))}
                </select>

                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="All">All availability</option>
                    <option>Available</option>
                    <option>Unavailable</option>
                </select>
            </section>


            {/* Inventory */}
            <section className="admin-table-wrap">
                {loading ? (
                    <p className="admin-empty">Loading cars...</p>
                ) : filtered.length === 0 ? (
                    <p className="admin-empty">No cars match your search or filters.</p>
                ) : (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Car</th>
                                <th>Category</th>
                                <th>Price / day</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((car) => {
                                const isAvailable = car.availability !== false;

                                return (
                                    <tr key={car._id}>
                                        <td>
                                            <div className="admin-car-cell">
                                                <img src={imgSrc(car.image)} alt={car.name} />
                                                <div>
                                                    <strong>{car.name}</strong>
                                                    <span>{car.brand} · {car.year}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{car.type}</td>
                                        <td>₦{car.price.toLocaleString()}</td>
                                        <td>
                                            <button
                                                className={`status-pill ${isAvailable ? "on" : "off"}`}
                                                onClick={() => toggleAvailability(car)}
                                                title="Click to change"
                                            >
                                                {isAvailable ? "Available" : "Unavailable"}
                                            </button>
                                        </td>
                                        <td>
                                            <div className="admin-row-actions">
                                                <button onClick={() => openEdit(car)}>Edit</button>
                                                <button className="danger" onClick={() => setToDelete(car)}>
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </section>


            {/* Add / edit form */}
            {editing && (
                <div className="admin-overlay" onClick={closeForm}>
                    <form className="admin-modal" onClick={(e) => e.stopPropagation()} onSubmit={saveCar}>
                        <h2>{editing === "new" ? "Add a car" : "Edit car"}</h2>

                        <div className="admin-grid">
                            <label>Name
                                <input required value={form.name} onChange={setField("name")} />
                            </label>
                            <label>Brand
                                <input required value={form.brand} onChange={setField("brand")} />
                            </label>
                            <label>Category
                                <select value={form.type} onChange={setField("type")}>
                                    {TYPES.map((t) => <option key={t}>{t}</option>)}
                                </select>
                            </label>
                            <label>Price per day (₦)
                                <input required type="number" min="0" value={form.price} onChange={setField("price")} />
                            </label>
                            <label>Seats
                                <input required type="number" min="1" value={form.seats} onChange={setField("seats")} />
                            </label>
                            <label>Year
                                <input required type="number" min="1990" value={form.year} onChange={setField("year")} />
                            </label>
                            <label>Transmission
                                <select value={form.transmission} onChange={setField("transmission")}>
                                    {TRANSMISSIONS.map((t) => <option key={t}>{t}</option>)}
                                </select>
                            </label>
                            <label>Fuel
                                <select value={form.fuel} onChange={setField("fuel")}>
                                    {FUELS.map((t) => <option key={t}>{t}</option>)}
                                </select>
                            </label>
                        </div>

                        <label>Description
                            <textarea required rows="3" value={form.description} onChange={setField("description")} />
                        </label>

                        <label>Features (separate with commas)
                            <input
                                placeholder="Leather Interior, Apple CarPlay, Parking Sensors"
                                value={form.features}
                                onChange={setField("features")}
                            />
                        </label>

                        <label>Car image {editing !== "new" && "(leave empty to keep the current one)"}
                            <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={pickFile} />
                        </label>

                        {preview && <img className="admin-preview" src={preview} alt="Preview" />}

                        <label className="admin-check">
                            <input type="checkbox" checked={form.availability} onChange={setField("availability")} />
                            Available for rent
                        </label>

                        {formError && <p className="admin-error">{formError}</p>}

                        <div className="admin-modal-actions">
                            <button type="button" className="admin-btn ghost" onClick={closeForm}>
                                Cancel
                            </button>
                            <button type="submit" className="admin-btn primary" disabled={saving}>
                                {saving ? "Saving..." : editing === "new" ? "Add car" : "Save changes"}
                            </button>
                        </div>
                    </form>
                </div>
            )}


            {/* Delete confirmation */}
            {toDelete && (
                <div className="admin-overlay" onClick={() => setToDelete(null)}>
                    <div className="admin-modal small" onClick={(e) => e.stopPropagation()}>
                        <h2>Delete {toDelete.name}?</h2>
                        <p className="admin-sub">This removes the car from the catalogue and cannot be undone.</p>
                        <div className="admin-modal-actions">
                            <button className="admin-btn ghost" onClick={() => setToDelete(null)}>
                                Cancel
                            </button>
                            <button className="admin-btn danger" onClick={deleteCar}>
                                Delete car
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {toast && <div className="admin-toast">{toast}</div>}

        </main>
    );
}

export default AdminCars;
