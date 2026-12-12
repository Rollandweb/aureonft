import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API } from "../auth";
import "./CarDetails.css";

const imgSrc = (p) => (!p ? "" : p.startsWith("http") ? p : `${API}${p}`);

const todayString = () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
};

const EMPTY = { name: "", phone: "", email: "", pickupDate: "", returnDate: "", message: "" };


function CarDetails() {

    const { id } = useParams();

    const [car, setCar] = useState(null);
    const [status, setStatus] = useState("loading"); 

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [sent, setSent] = useState(false);


    useEffect(() => {

        fetch(`${API}/api/cars/${id}`)
            .then((res) => (res.ok ? res.json() : Promise.reject()))
            .then((data) => {
                setCar(data);
                setStatus("ok");
            })
            .catch(() => setStatus("missing"));

    }, [id]);


    const days = useMemo(() => {
        if (!form.pickupDate || !form.returnDate) return 0;
        const diff = (new Date(form.returnDate) - new Date(form.pickupDate)) / 86400000;
        return diff < 0 ? 0 : Math.max(diff, 1);
    }, [form.pickupDate, form.returnDate]);


    const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const openModal = () => {
        setForm(EMPTY);
        setError("");
        setSent(false);
        setOpen(true);
    };

    const closeModal = () => !sending && setOpen(false);


    const submit = async (e) => {

        e.preventDefault();

        setError("");
        setSending(true);

        try {

            const res = await fetch(`${API}/api/requests`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ carId: car._id, ...form }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) throw new Error(data.message || "Could not send your request");

            setSent(true);

        } catch (err) {

            setError(err.message);

        } finally {

            setSending(false);
        }
    };


    if (status === "loading") {
        return <main className="details-page"><p className="details-note">Loading car...</p></main>;
    }

    if (status === "missing") {
        return (
            <main className="details-page">
                <p className="details-note">We couldn't find that car.</p>
                <Link to="/catalogue" className="details-back">← Back to catalogue</Link>
            </main>
        );
    }

    const unavailable = car.availability === false;


    return (
        <main className="details-page">

            <Link to="/catalogue" className="details-back">
                <i className="fa-solid fa-arrow-left"></i> Back to catalogue
            </Link>


            <section className="details-layout">

                {/* Image */}
                <div className={`details-image ${unavailable ? "dimmed" : ""}`}>
                    <img src={imgSrc(car.image)} alt={car.name} />
                    <span className="car-tag">{car.type}</span>
                </div>


                {/* Info */}
                <div className="details-info">

                    <p className="section-label">{car.brand.toUpperCase()}</p>

                    <h1>{car.name}</h1>

                    <p className="details-price">
                        ₦{car.price.toLocaleString()} <span>/day</span>
                    </p>

                    <p className="details-description">{car.description}</p>

                    <div className="details-specs">
                        <div><i className="fa-solid fa-user-group"></i><span>Seats</span><strong>{car.seats}</strong></div>
                        <div><i className="fa-solid fa-gauge-high"></i><span>Transmission</span><strong>{car.transmission}</strong></div>
                        <div><i className="fa-solid fa-gas-pump"></i><span>Fuel</span><strong>{car.fuel}</strong></div>
                        <div><i className="fa-solid fa-calendar"></i><span>Year</span><strong>{car.year}</strong></div>
                    </div>

                    {car.features?.length > 0 && (
                        <>
                            <h2>Features</h2>
                            <ul className="details-features">
                                {car.features.map((feature) => (
                                    <li key={feature}>
                                        <i className="fa-solid fa-check"></i> {feature}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                    {unavailable ? (
                        <span className="unavailable-label">
                            <i className="fa-solid fa-circle-xmark"></i> Unavailable
                        </span>
                    ) : (
                        <button className="rent-btn details-rent" onClick={openModal}>
                            Rent Now
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    )}

                </div>

            </section>


            {/* Request pop-up */}
            {open && (
                <div className="request-overlay" onClick={closeModal}>

                    <div className="request-modal" onClick={(e) => e.stopPropagation()}>

                        {sent ? (

                            <div className="request-sent">
                                <i className="fa-solid fa-circle-check"></i>
                                <h2>Request sent</h2>
                                <p>
                                    Thank you, {form.name.split(" ")[0]}. Our representative will contact you
                                    on {form.phone} or {form.email} to confirm your booking and arrange payment.
                                </p>
                                <button className="rent-btn" onClick={() => setOpen(false)}>Done</button>
                            </div>

                        ) : (

                            <form onSubmit={submit}>

                                <h2>Request this car</h2>

                                <div className="request-car">
                                    <img src={imgSrc(car.image)} alt="" />
                                    <div>
                                        <strong>{car.name}</strong>
                                        <span>{car.brand} · {car.year} · {car.type}</span>
                                        <em>₦{car.price.toLocaleString()} /day</em>
                                    </div>
                                </div>

                                <p className="request-intro">
                                    Add your details below. Our representative will use them to contact you
                                    and confirm your booking.
                                </p>

                                <label>Full name
                                    <input required value={form.name} onChange={setField("name")} placeholder="Your name" />
                                </label>

                                <div className="request-row">
                                    <label>Phone number
                                        <input required type="tel" value={form.phone} onChange={setField("phone")} placeholder="+234 ..." />
                                    </label>
                                    <label>Email address
                                        <input required type="email" value={form.email} onChange={setField("email")} placeholder="you@example.com" />
                                    </label>
                                </div>

                                <div className="request-row">
                                    <label>Pick-up date
                                        <input required type="date" min={todayString()} value={form.pickupDate} onChange={setField("pickupDate")} />
                                    </label>
                                    <label>Return date
                                        <input required type="date" min={form.pickupDate || todayString()} value={form.returnDate} onChange={setField("returnDate")} />
                                    </label>
                                </div>

                                <label>Message <span>(optional)</span>
                                    <textarea rows="3" maxLength="500" value={form.message} onChange={setField("message")} placeholder="Anything we should know?" />
                                </label>

                                {days > 0 && (
                                    <p className="request-total">
                                        Estimated total for {days} day{days > 1 ? "s" : ""}:
                                        <strong> ₦{(days * car.price).toLocaleString()}</strong>
                                    </p>
                                )}

                                {error && <p className="request-error">{error}</p>}

                                <div className="request-actions">
                                    <button type="button" className="request-cancel" onClick={closeModal}>Cancel</button>
                                    <button type="submit" className="rent-btn" disabled={sending}>
                                        {sending ? "Sending..." : "Send request"}
                                    </button>
                                </div>

                            </form>

                        )}

                    </div>

                </div>
            )}

        </main>
    );
}

export default CarDetails;
