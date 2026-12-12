import { Link } from 'react-router-dom';
import './footer.css';

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* Brand Thingy */}
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <img
                            src="/favicon.svg"
                            alt=""
                            className="footer-logo-icon"
                        />
                        <span className="footer-logo-aureon">Aureon</span>
                        <span className="footer-logo-ft">FT</span>
                    </Link>

                    <p>
                        Experience comfort, elegance and freedom on every journey.
                        Your destination begins with the right ride.
                    </p>

                    <div className="footer-socials">
                        <a href="#" aria-label="Facebook">f</a>
                        <a href="#" aria-label="Instagram">ig</a>
                        <a href="#" aria-label="Twitter">𝕏</a>
                        <a href="#" aria-label="LinkedIn">in</a>
                    </div>
                </div>


                {/* Quick Links */}
                <div className="footer-column">
                    <h3>Quick Links</h3>

                    <Link to="/">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/catalogue">Car Catalogue</Link>
                    <Link to="/faq">FAQ</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/contact">Contact</Link>
                </div>


                {/* Contact */}
                    <div className="footer-column footer-contact">
                    <h3>Contact Us</h3>

                    <p>
                        <i className="fa-solid fa-location-dot contact-icon"></i>
                        Ikeja, Lagos State, Nigeria.
                    </p>

                    <p>
                        <i className="fa-solid fa-envelope contact-icon"></i>
                        info@aureonft.com
                    </p>

                    <p>
                        <i className="fa-solid fa-phone contact-icon"></i>
                        +234 812 554 1750
                    </p>

                    <p>
                        <i className="fa-regular fa-clock contact-icon"></i>
                        Mon - Sat: 8:00 AM - 6:00 PM
                    </p>
                </div>
            </div>


            {/* Bottom Footer Stuff */}
            <div className="footer-bottom">

                <p>
                    © 2026 AureonFT. All rights reserved.
                </p>

                <div className="footer-bottom-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>

            </div>

        </footer>
    );
}

export default Footer;