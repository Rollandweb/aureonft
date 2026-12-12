import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {

    const [hideHeader, setHideHeader] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const location = useLocation();
    const moreActive = location.pathname === "/contact" || location.pathname === "/blog";
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {

        const handleScroll = () => {

            const currentScrollY = window.scrollY;

            if (currentScrollY <= 50) {
                setHideHeader(false);
            }

            else if (currentScrollY > lastScrollY) {
                setHideHeader(true);
            }

            else if (currentScrollY < lastScrollY) {
                setHideHeader(false);
            }

            setLastScrollY(currentScrollY);
        };


        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [lastScrollY]);


    return (
        <header className={`header ${hideHeader && !menuOpen ? "header-hidden" : ""}`}>

            {/* Logo */}
            <Link to="/" className="brand">
                <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="AureonFT" />
                <span className="brand-aureon">Aureon</span>
                <span className="brand-ft">FT</span>
            </Link>


            <button
                className={`menu-toggle ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>


            <div
                className={`header-menu ${menuOpen ? "open" : ""}`}
                onClick={(e) => e.target.closest("a") && setMenuOpen(false)}
            >


            {/* Navigation */}
            <nav className="main-nav">

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                    }
                >
                    About
                </NavLink>

                <NavLink
                    to="/services"
                    className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                    }
                >
                    Services
                </NavLink>

                <NavLink
                    to="/catalogue"
                    className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                    }
                >
                    Car Catalogue
                </NavLink>

                <NavLink
                    to="/faq"
                    className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                    }
                >
                    FAQ
                </NavLink>


                {/* More dropdown */}
                <div className="more-menu">

                    <button
                        className={`more-button ${moreActive ? "active" : ""}`}
                        onClick={() => {
                            document
                                .querySelector(".dropdown-menu")
                                .classList.toggle("show-dropdown");
                        }}
                    >
                        More
                        <span className="dropdown-arrow">-</span>
                    </button>

                    <div className="dropdown-menu">

                        <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                                isActive ? "dropdown-active" : ""
                            }
                        >
                            Contact
                        </NavLink>

                        <NavLink
                            to="/blog"
                            className={({ isActive }) =>
                                isActive ? "dropdown-active" : ""
                            }
                        >
                            Blog
                        </NavLink>

                    </div>

                </div>

            </nav>


            {/* Right side */}
            <div className="header-right">

                <Link
                    to="/signup"
                    className="signup-btn"
                >
                    Sign Up
                </Link>


                {/* Logo */}
                <Link to="/" className="header-logo" aria-label="AureonFT home">
                    <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="AureonFT" />
                </Link>

            </div>

            </div>

        </header>
    );
}

export default Header;
