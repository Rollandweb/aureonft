import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Services.css";


function useScrollAnimation() {
    const elementRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add("animate-in");
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.15,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return elementRef;
}


function Services() {

    const heroRef = useScrollAnimation();
    const servicesRef = useScrollAnimation();


    return (
        <main className="services-page">

            {/* Hero */}
            <section className="services-hero">

                <div
                    ref={heroRef}
                    className="services-hero-content services-fade-up"
                >

                    <p className="section-label">
                        WHAT WE OFFER
                    </p>

                    <h1>
                        Services designed for
                        <span> your comfort.</span>
                    </h1>

                    <p className="services-intro">
                        From premium vehicles to seamless booking,
                        AureonFT makes every part of your journey simple,
                        comfortable, and effortless.
                    </p>

                </div>

            </section>


            {/* Services */}
            <section className="services-section">

                <div
                    ref={servicesRef}
                    className="services-grid"
                >

                    {/* Service 1 */}
                    <div className="service-card service-card-1">

                        <div className="service-icon">
                            <i className="fa-solid fa-car"></i>
                        </div>

                        <h2>
                            Luxury Car Rental
                        </h2>

                        <p>
                            Choose from a carefully selected range
                            of comfortable and stylish vehicles for
                            every kind of journey.
                        </p>

                        <Link
                            to="/catalogue"
                            className="service-link"
                        >
                            Explore Cars
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                    </div>


                    {/* Service 2 */}
                    <div className="service-card service-card-2">

                        <div className="service-icon">
                            <i className="fa-solid fa-calendar-check"></i>
                        </div>

                        <h2>
                            Easy Booking
                        </h2>

                        <p>
                            Book your preferred vehicle quickly
                            and conveniently with our simple
                            online booking experience.
                        </p>

                        <Link
                            to="/"
                            className="service-link"
                        >
                            Book a Ride
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                    </div>


                    {/* Service 3 */}
                    <div className="service-card service-card-3">

                        <div className="service-icon">
                            <i className="fa-solid fa-key"></i>
                        </div>

                        <h2>
                            Flexible Rentals
                        </h2>

                        <p>
                            Whether you need a car for a short trip,
                            business meeting, or extended journey,
                            we've got you covered.
                        </p>

                        <Link
                            to="/contact"
                            className="service-link"
                        >
                            Get Started
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                    </div>


                    {/* Service 4 */}
                    <div className="service-card service-card-4">

                        <div className="service-icon">
                            <i className="fa-solid fa-headset"></i>
                        </div>

                        <h2>
                            Customer Support
                        </h2>

                        <p>
                            Our team is available to help you with
                            your booking, vehicle selection, and
                            any questions along the way.
                        </p>

                        <Link
                            to="/contact"
                            className="service-link"
                        >
                            Contact Us
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Services;