import { useEffect, useRef, useState } from "react";
import "./Signin.css";
import { Link, useNavigate } from "react-router-dom";
import { API, saveSession } from "../auth";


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


function Signin() {

    const heroRef = useScrollAnimation();
    const contactInfoRef = useScrollAnimation();
    const contactFormRef = useScrollAnimation();
    const mapHeadingRef = useScrollAnimation();
    const mapRef = useScrollAnimation();

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e) => {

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

            if (!res.ok) {
                throw new Error(data.message || "Sign in failed");
            }

            saveSession(data.token, data.user);

            // Admins go to the dashboard, everyone else to the home page
            navigate(data.user.role === "admin" ? "/admin" : "/");

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);
        }
    };


    return (
        <main className="contact-page">


            {/* Contact Hero */}
            <section className="contact-hero">

                <div
                    ref={heroRef}
                    className="contact-hero-content contact-fade-up"
                >

                    <p className="section-label">
                        SIGN IN TO YOUR ACCOUNT
                    </p>

                    <h1>
                        Got an account? <span>Sign in</span> to continue
                    </h1>

                    <p>
                        Sign in to your account to access your personalized dashboard and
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

                        <form className="contact-form" onSubmit={handleSubmit}>

                            <div className="form-row">
                                <div className="form-group">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />

                                </div>

                            </div>


                            <div className="form-group">

                                <label>
                                    Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            {error && (
                                <p style={{ margin: "0 0 14px", color: "#ff6b6f", fontSize: "14px" }}>
                                    {error}
                                </p>
                            )}
                            <div className="login-options">
                                <label className="remember-me">
                                    <input type="checkbox" name="remember" />
                                    Remember Me
                                </label>
                                <Link to="/forgot-password" className="forgot-password">
                                    Forgot Password?
                                </Link>
                            </div>
                            


                            <button
                                type="submit"
                                className="contact-submit"
                                disabled={loading}
                            >
                                {loading ? "Signing in..." : "Sign in"}

                                <i className="fa-solid fa-arrow-right"></i>

                            </button>

                        </form>

                    </div>

                </div>

            </section>


           

        </main>
    );
}

export default Signin;