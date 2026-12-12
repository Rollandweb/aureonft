import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

import carImage5 from "../assets/car journey.jfif";
import carImage6 from "../assets/car rental.jfif";
import carImage7 from "../assets/road trip.jfif";
import carImage8 from "../assets/luxury drive.jfif";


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


function Blog() {

    const heroRef = useScrollAnimation();
    const featuredRef = useScrollAnimation();
    const blogGridRef = useScrollAnimation();


    return (
        <main className="blog-page">


            {/* Blog Hero */}
            <section className="blog-hero">

                <div
                    ref={heroRef}
                    className="blog-hero-content blog-fade-up"
                >

                    <p className="section-label">
                        AUREONFT JOURNAL
                    </p>

                    <h1>
                        Stories from the
                        <span> road.</span>
                    </h1>

                    <p>
                        Discover travel inspiration, driving tips,
                        car guides, and stories designed to make
                        every journey better.
                    </p>

                </div>

            </section>


            {/* Blog Content */}
            <section className="blog-section">


                {/* Featured Article */}
                <article
                    ref={featuredRef}
                    className="featured-post blog-featured-animation"
                >

                    <div className="featured-image">

                        <img
                            src={carImage5}
                            alt="Luxury car"
                        />

                        <span className="post-category">
                            Featured
                        </span>

                    </div>


                    <div className="featured-content">

                        <div className="post-meta">
                            <span>Travel</span>
                            <span>•</span>
                            <span>September 18, 2026</span>
                        </div>

                        <h2>
                            Why the right car can change
                            your entire journey
                        </h2>

                        <p>
                            Your journey is more than simply getting
                            from one place to another. Discover how the
                            right vehicle can transform an ordinary trip
                            into a comfortable and memorable experience.
                        </p>

                        <Link
                            to="#"
                            className="read-more"
                        >
                            Read Article
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>

                    </div>

                </article>


                {/* Blog Grid */}
                <div
                    ref={blogGridRef}
                    className="blog-grid"
                >


                    {/* Post 1 */}
                    <article className="blog-card blog-card-1">

                        <div className="blog-card-image">

                            <img
                                src={carImage6}
                                alt="Luxury vehicle"
                            />

                        </div>


                        <div className="blog-card-content">

                            <div className="post-meta">
                                <span>Car Guide</span>
                                <span>•</span>
                                <span>Sep 12, 2026</span>
                            </div>

                            <h2>
                                What to look for when
                                choosing a rental car
                            </h2>

                            <p>
                                From comfort to fuel efficiency,
                                here are the things worth considering
                                before choosing your next rental.
                            </p>

                            <Link
                                to="#"
                                className="read-more"
                            >
                                Read More
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>

                        </div>

                    </article>


                    {/* Post 2 */}
                    <article className="blog-card blog-card-2">

                        <div className="blog-card-image">

                            <img
                                src={carImage7}
                                alt="Car on the road"
                            />

                        </div>


                        <div className="blog-card-content">

                            <div className="post-meta">
                                <span>Travel</span>
                                <span>•</span>
                                <span>Sep 08, 2026</span>
                            </div>

                            <h2>
                                Making road trips more
                                comfortable
                            </h2>

                            <p>
                                Simple ways to make your next road
                                trip smoother, more relaxing, and
                                much more enjoyable.
                            </p>

                            <Link
                                to="#"
                                className="read-more"
                            >
                                Read More
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>

                        </div>

                    </article>


                    {/* Post 3 */}
                    <article className="blog-card blog-card-3">

                        <div className="blog-card-image">

                            <img
                                src={carImage8}
                                alt="Premium car"
                            />

                        </div>


                        <div className="blog-card-content">

                            <div className="post-meta">
                                <span>Luxury</span>
                                <span>•</span>
                                <span>Sep 02, 2026</span>
                            </div>

                            <h2>
                                The little things that make
                                a luxury drive special
                            </h2>

                            <p>
                                Luxury isn't always about the biggest
                                features. Sometimes, it's about the
                                small details you notice along the way.
                            </p>

                            <Link
                                to="#"
                                className="read-more"
                            >
                                Read More
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>

                        </div>

                    </article>


                </div>

            </section>

        </main>
    );
}

export default Blog;