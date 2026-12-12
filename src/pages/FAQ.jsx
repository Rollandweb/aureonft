import { useEffect, useRef, useState } from "react";
import "./FAQ.css";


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


function FAQ() {

    const [openIndex, setOpenIndex] = useState(null);

    const heroRef = useScrollAnimation();
    const faqRef = useScrollAnimation();


    const faqs = [
        {
            question: "How do I book a car?",
            answer:
                "Simply choose your preferred vehicle from our catalogue, select your rental dates, and follow the booking process. Our team will confirm your reservation and provide the necessary details."
        },
        {
            question: "What documents do I need to rent a car?",
            answer:
                "You will generally need a valid driver's licence and a valid means of identification. Additional documents may be required depending on the vehicle and rental arrangement."
        },
        {
            question: "Can I cancel my booking?",
            answer:
                "Yes. Cancellation terms may vary depending on your booking. Please contact our support team as soon as possible if you need to cancel or change your reservation."
        },
        {
            question: "Do you offer different types of vehicles?",
            answer:
                "Yes. Our catalogue is designed to include different vehicle categories, from comfortable everyday cars to luxury vehicles and SUVs."
        },
        {
            question: "How long can I rent a vehicle?",
            answer:
                "Rental periods can be arranged according to your needs. Whether you need a vehicle for a short trip or an extended period, you can discuss the available options with our team."
        },
        {
            question: "How can I contact AureonFT?",
            answer:
                "You can reach us through our Contact page, email, or phone. Our team will be happy to assist you with bookings and other enquiries."
        }
    ];


    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };


    return (
        <main className="faq-page">


            {/* FAQ Hero */}
            <section className="faq-hero">

                <div
                    ref={heroRef}
                    className="faq-hero-content faq-fade-up"
                >

                    <p className="section-label">
                        HAVE QUESTIONS?
                    </p>

                    <h1>
                        Frequently Asked
                        <span> Questions.</span>
                    </h1>

                    <p>
                        Everything you need to know about renting a vehicle
                        and getting started with AureonFT.
                    </p>

                </div>

            </section>


            {/* FAQ List */}
            <section className="faq-section">

                <div
                    ref={faqRef}
                    className="faq-list"
                >

                    {faqs.map((faq, index) => (

                        <div
                            className={`faq-item faq-item-${index + 1} ${
                                openIndex === index ? "open" : ""
                            }`}
                            key={index}
                        >

                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >

                                <span>
                                    {faq.question}
                                </span>

                                <span className="faq-icon">
                                    <i className="fa-solid fa-plus"></i>
                                </span>

                            </button>


                            <div className="faq-answer">

                                <p>
                                    {faq.answer}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

        </main>
    );
}

export default FAQ;