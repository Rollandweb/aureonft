import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Catalogue.css";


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


function Catalogue() {

    const [cars, setCars] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All Cars");

    const heroRef = useScrollAnimation();
    const categoriesRef = useScrollAnimation();
    const carsRef = useScrollAnimation();


    useEffect(() => {

        fetch("http://localhost:5000/api/cars")

            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch cars");
                }

                return response.json();

            })

            .then((data) => {

                setCars(data);

            })

            .catch((error) => {

                console.error("Failed to fetch cars:", error);

            });

    }, []);


    const categories = [
        "All Cars",
        "Sedan",
        "SUV",
        "Coupe",
        "Hatchback",
        "Luxury",
        "Electric",
        "Hybrid"
    ];


    const filteredCars =
        selectedCategory === "All Cars"
            ? cars
            : cars.filter(
                (car) => car.type === selectedCategory
            );


    return (
        <main className="catalogue-page">


            {/* Catalogue Header */}

            <section className="catalogue-hero">

                <div
                    ref={heroRef}
                    className="catalogue-hero-content catalogue-fade-up"
                >

                    <p className="section-label">
                        OUR FLEET
                    </p>

                    <h1>
                        Find the right car for
                        <span> your journey.</span>
                    </h1>

                    <p>
                        Explore our collection of carefully selected vehicles,
                        designed to make every journey comfortable and memorable.
                    </p>

                </div>

            </section>



            {/* Category Navigation */}

            <section className="catalogue-section">

                <div
                    ref={categoriesRef}
                    className="catalogue-categories catalogue-fade-up"
                >

                    {categories.map((category) => (

                        <button
                            key={category}
                            className={`category-btn ${selectedCategory === category
                                    ? "active"
                                    : ""
                                }`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>



                {/* Cars */}

                <div
                    ref={carsRef}
                    className="cars-grid"
                >

                    {filteredCars.length === 0 ? (

                        <p className="no-cars">
                            No cars available in this category.
                        </p>

                    ) : (

                        filteredCars.map((car, index) => (

                            <div
                                key={car._id}
                                className={`car-card car-card-${(index % 4) + 1}${car.availability === false ? " unavailable" : ""}`}
                            >


                                {/* Car Image */}

                                <div className="car-image-container">

                                    <img
                                        src={
                                            car.image.startsWith("http")
                                                ? car.image
                                                : `http://localhost:5000${car.image}`
                                        }
                                        alt={car.name}
                                    />

                                    <span className="car-tag">
                                        {car.type}
                                    </span>

                                </div>



                                {/* Car Information */}

                                <div className="car-info">


                                    {/* Name + Price */}

                                    <div className="car-title-row">

                                        <h2>
                                            {car.name}
                                        </h2>

                                        <span className="car-price">

                                            ₦{car.price.toLocaleString()}

                                            <span>
                                                /day
                                            </span>

                                        </span>

                                    </div>



                                    {/* Specifications */}

                                    <div className="car-specs">

                                        <span>
                                            <i className="fa-solid fa-user-group"></i>
                                            {car.seats} Seats
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-gauge-high"></i>
                                            {car.transmission}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-gas-pump"></i>
                                            {car.fuel}
                                        </span>

                                    </div>



                                    {/* Rent Button */}

                                    {car.availability === false ? (

                                        <span className="unavailable-label">
                                            <i className="fa-solid fa-circle-xmark"></i>
                                            Unavailable
                                        </span>

                                    ) : (

                                        <Link
                                            to={`/catalogue/${car._id}`}
                                            className="rent-btn"
                                        >
                                            Rent Now

                                            <i className="fa-solid fa-arrow-right"></i>

                                        </Link>

                                    )}


                                </div>

                            </div>

                        ))

                    )}

                </div>

            </section>

        </main>
    );
}


export default Catalogue;