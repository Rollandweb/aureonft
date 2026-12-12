import { useEffect, useRef } from "react";
import "./Contact.css";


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


function Contact() {

    const heroRef = useScrollAnimation();
    const contactInfoRef = useScrollAnimation();
    const contactFormRef = useScrollAnimation();
    const mapHeadingRef = useScrollAnimation();
    const mapRef = useScrollAnimation();


    return (
        <main className="contact-page">


            {/* Contact Hero */}
            <section className="contact-hero">

                <div
                    ref={heroRef}
                    className="contact-hero-content contact-fade-up"
                >

                    <p className="section-label">
                        GET IN TOUCH
                    </p>

                    <h1>
                        Let's talk about
                        <span> your journey.</span>
                    </h1>

                    <p>
                        Have a question, need help choosing a vehicle,
                        or ready to make a booking? We're here to help.
                    </p>

                </div>

            </section>


            {/* Contact Information + Form */}
            <section className="contact-section">

                <div className="contact-grid">


                    {/* Contact Information */}
                    <div
                        ref={contactInfoRef}
                        className="contact-information contact-fade-left"
                    >

                        <p className="contact-small-title">
                            CONTACT INFORMATION
                        </p>

                        <h2>
                            We're always happy
                            <br />
                            to hear from you.
                        </h2>

                        <p className="contact-description">
                            Reach out to us through any of the channels
                            below and our team will get back to you as
                            soon as possible.
                        </p>


                        <div className="contact-details">


                            <div className="contact-detail">

                                <div className="contact-detail-icon">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>

                                <div>

                                    <h3>
                                        Our Location
                                    </h3>

                                    <p>
                                        No. 3, 4, 5 & 6 Joshua Akano Close,
                                        Off Obafemi Awolowo Way,
                                        <br />
                                        Ikeja, Lagos State, Nigeria.
                                    </p>

                                </div>

                            </div>


                            <div className="contact-detail">

                                <div className="contact-detail-icon">
                                    <i className="fa-solid fa-phone"></i>
                                </div>

                                <div>

                                    <h3>
                                        Phone
                                    </h3>

                                    <p>
                                        +234 812 554 1750
                                    </p>

                                </div>

                            </div>


                            <div className="contact-detail">

                                <div className="contact-detail-icon">
                                    <i className="fa-solid fa-envelope"></i>
                                </div>

                                <div>

                                    <h3>
                                        Email
                                    </h3>

                                    <p>
                                        info@aureonft.com
                                    </p>

                                </div>

                            </div>


                        </div>

                    </div>


                    {/* Contact Form */}
                    <div
                        ref={contactFormRef}
                        className="contact-form-container contact-fade-right"
                    >

                        <form className="contact-form">

                            <div className="form-row">

                                <div className="form-group">

                                    <label>
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Your name"
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                    />

                                </div>

                            </div>


                            <div className="form-group">

                                <label>
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="How can we help?"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Message
                                </label>

                                <textarea
                                    rows="6"
                                    placeholder="Write your message..."
                                ></textarea>

                            </div>


                            <button
                                type="submit"
                                className="contact-submit"
                            >
                                Send Message

                                <i className="fa-solid fa-arrow-right"></i>

                            </button>

                        </form>

                    </div>

                </div>

            </section>


            {/* Map */}
            <section className="map-section">

                <div
                    ref={mapHeadingRef}
                    className="map-heading contact-fade-up"
                >

                    <div>

                        <p className="section-label">
                            FIND US
                        </p>

                        <h2>
                            Visit our location.
                        </h2>

                    </div>


                    <a
                        href="https://www.google.com/maps/search/?api=1&query=New+Horizons+Nigeria+Joshua+Akano+Close+Ikeja+Lagos"
                        target="_blank"
                        rel="noreferrer"
                        className="directions-btn"
                    >
                        Get Directions

                        <i className="fa-solid fa-arrow-up-right-from-square"></i>

                    </a>

                </div>


                <div
                    ref={mapRef}
                    className="map-container contact-fade-up"
                >

                    <iframe
                        title="New Horizons Nigeria Location"
                        src="https://www.google.com/maps?q=New%20Horizons%20Nigeria%2C%20Joshua%20Akano%20Close%2C%20Ikeja%2C%20Lagos&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

                </div>

            </section>


        </main>
    );
}

export default Contact;