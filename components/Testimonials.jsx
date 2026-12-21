
"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import "@/styles/testimonials.css";

import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
    {
        name: "Ahmed Raza",
        role: "Residential Client - Karachi",
        text: "Pool Captain built our swimming pool with excellent quality. Their maintenance service is also very professional and timely.",
        rating: 5,
    },
    {
        name: "Sarah Khan",
        role: "Homeowner - DHA Karachi",
        text: "Very professional team for pool construction and repair. They handled everything from filtration system to finishing perfectly.",
        rating: 5,
    },
    {
        name: "Ali Enterprises",
        role: "Commercial Project Client",
        text: "We hired them for a commercial swimming pool project. Excellent engineering, equipment supply, and after-service support.",
        rating: 5,
    },
    {
        name: "Land Scape",
        role: "Construction Partner",
        text: "Reliable company for spa and pool construction. Their technical team is highly skilled in modern pool systems.",
        rating: 5,
    },
];

export default function Testimonials() {

    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            className="testimonials_section"
            aria-labelledby="testimonials-title"
        >

            {/* HEADER */}

            <div className="testimonials_header">

                <h2
                    className="what_our_clientSays_title"
                    id="testimonials-title"
                >
                    What Our Clients Say
                </h2>

                <p className="what_our_clientSays_desc">
                    We are thrilled to share some heartwarming testimonial
                    straight from the mouths of our satisfied clients.
                </p>

            </div>

            {/* TESTIMONIAL GRID */}

            <div className="testimonials_grid">

                {testimonials.map((item, index) => (

                    <motion.article
                        key={item.name}
                        className="testimonial_card"

                        initial={
                            shouldReduceMotion
                                ? false
                                : { opacity: 0, y: 35 }
                        }

                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}

                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.5,
                            delay: shouldReduceMotion ? 0 : index * 0.08,
                        }}

                        viewport={{
                            once: true,
                            amount: 0.15,
                        }}

                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : { y: -8 }
                        }
                    >

                        {/* QUOTE ICON */}

                        <div className="quote_icon" aria-hidden="true">
                            <FaQuoteLeft />
                        </div>

                        {/* TESTIMONIAL */}

                        <p className="testimonial_text">
                            {item.text}
                        </p>

                        {/* STAR RATING */}

                        <div
                            className="rating"
                            role="img"
                            aria-label={`${item.rating} out of 5 stars`}
                        >

                            {Array.from(
                                { length: item.rating },
                                (_, i) => (
                                    <FaStar key={i} aria-hidden="true" />
                                )
                            )}

                        </div>

                        {/* CLIENT INFORMATION */}

                        <div className="client_info">

                            <h3>{item.name}</h3>

                            <span>{item.role}</span>

                        </div>

                    </motion.article>

                ))}

            </div>

        </section>
    );
}
