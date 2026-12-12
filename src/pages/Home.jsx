import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const CarStage = lazy(() => import("./CarStage"));


function Home() {

    const [textIn, setTextIn] = useState(false);
    const [bookingIn, setBookingIn] = useState(false);


    const revealContent = useCallback(() => {
        setTextIn(true);
        setTimeout(() => setBookingIn(true), 700);
    }, []);

    useEffect(() => {
        const id = setTimeout(revealContent, 12000);
        return () => clearTimeout(id);
    }, [revealContent]);


    return (
        <main className="home-page">

            {/* Hero Section */}
            <section className="hero-section">

                {/* 3D car */}
                <div className="hero-stage">
                    <Suspense fallback={null}>
                        <CarStage onArrive={revealContent} />
                    </Suspense>
                </div>

                <div className="hero-content">

                    {/* Hero Text */}
                    <div
                        className={`hero-text fade-in-left${textIn ? " animate-in" : ""}`}
                    >

                        <h1>
                            Let <span>comfort</span> be your
                            <br />
                            travel companion.
                        </h1>

                        <p>
                            Experience the ease of luxury rides, seamless booking,
                            and the freedom to go wherever comfort takes you.
                        </p>

                        <div className="hero-buttons">

                            <Link to="/catalogue" className="book-btn">
                                Book Now
                            </Link>

                            <button className="watch-btn">
                                <span className="play-icon">-</span>
                                Watch Video
                            </button>

                        </div>

                    </div>

                </div>

            </section>


            {/* Booking Section */}
            <section
                className={`booking-section fade-in-up${bookingIn ? " animate-in" : ""}`}
            >

                <div className="booking-box">

                    <div className="booking-field">
                        <label>Pick-up Location</label>
                        <input
                            type="text"
                            placeholder="Enter city or airport"
                        />
                    </div>


                    <div className="booking-field">
                        <label>Drop-off Location</label>
                        <input
                            type="text"
                            placeholder="Enter destination"
                        />
                    </div>


                    <div className="booking-field">
                        <label>Pick-up Date</label>
                        <input type="date" />
                    </div>


                    <div className="booking-field">
                        <label>Return Date</label>
                        <input type="date" />
                    </div>


                    <div className="booking-field">
                        <label>Car Type</label>

                        <select defaultValue="">
                            <option value="" disabled>
                                Select type
                            </option>

                            <option>Economy</option>
                            <option>Luxury</option>
                            <option>SUV</option>
                            <option>Convertible</option>
                            <option>Electric</option>
                        </select>

                    </div>


                    <button className="search-btn">
                        Submit
                    </button>

                </div>

            </section>

        </main>
    );
}

export default Home;