import { useEffect, useRef } from "react";
import "./Signup.css";
import { Link } from "react-router-dom";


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


function Signup() {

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
                        SIGN UP FOR AN ACCOUNT
                    </p>

                    <h1>
                        Don't have an account? <span>Sign up</span> to get started
                    </h1>

                    <p>
                        Sign up for an account to access your personalized dashboard and
                         manage your bookings.
                    </p>

                </div>

            </section>


            {/* Contact Information + Form */}
            <section className="contact-section">

                <div className="signin-container">


                    {/* Contact Information */}
                    <div
                        ref={contactInfoRef}
                        className="contact-information"
                    >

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
                                    Phone Number
                                </label>

                                <input
                                    type="number"
                                    placeholder="Your phone number"
                                />

                            </div>



                            <div className="form-group">

                                <label>
                                    Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Your password"
                                />
                            </div>

                            <div className="form-group">

                                <label>
                                    Confirm Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Your password"
                                />
                            </div>

                            <div className="form-checkbox">
                                <input type="checkbox" id="reminders" name="reminders" />
                                <label htmlFor="reminders">
                                    send me reminders and updates about my bookings and special offers.
                                </label>
                            </div>

                            <div className="form-checkbox">
                                <input type="checkbox" id="newsletter" name="newsletter" />
                                <label htmlFor="newsletter">
                                    sucscribe to the newsletter for the latest news and updates from AureonFT.
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="contact-submit"
                            >
                                Sign up

                                <i className="fa-solid fa-arrow-right"></i>

                            </button>

                        </form>

                    </div>

                </div>

            </section>


           

        </main>
    );
}

export default Signup;