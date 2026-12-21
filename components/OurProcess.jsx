
"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
    FaClipboardList,
    FaTools,
    FaWater,
    FaCogs,
    FaCheckCircle,
    FaBuilding,
} from "react-icons/fa";

import "@/styles/ourprocess.css";

const processData = [
    {
        icon: FaClipboardList,
        title: "Site Inspection & Planning",
        desc: "We analyze site conditions and plan custom swimming pool construction, maintenance or renovation based on client requirements.",
    },
    {
        icon: FaTools,
        title: "Technical Design & Engineering",
        desc: "Our engineers design pool structure, plumbing layout, filtration system and waterproofing with modern standards.",
    },
    {
        icon: FaWater,
        title: "Pool Construction & Installation",
        desc: "We execute full swimming pool construction including concrete work, tiling, waterproofing and hydraulic systems.",
    },
    {
        icon: FaCogs,
        title: "Equipment & System Setup",
        desc: "Installation of pool pumps, filters, chemical dosing systems, heating systems and water treatment equipment.",
    },
    {
        icon: FaCheckCircle,
        title: "Testing & Quality Assurance",
        desc: "We test water quality, leakage, filtration performance and safety standards before project handover.",
    },
    {
        icon: FaBuilding,
        title: "Maintenance & After-Sales Support",
        desc: "Regular pool maintenance, repair services, cleaning, chemical supply and long-term technical support.",
    },
];

export default function OurProcess() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            className="process_section"
            aria-labelledby="our-process-title"
        >

            {/* HEADER */}

            <div className="process_header">

                <h2
                    className="our-prof-process-title"
                    id="our-process-title"
                >
                    Our Professional Process
                </h2>

                <p className="our-prof-process-desc">
                    Complete swimming pool construction, maintenance,
                    repair, filtration and spa engineering workflow in Pakistan.
                </p>

            </div>

            {/* PROCESS GRID */}

            <div className="process_grid">

                {processData.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <motion.article
                            key={item.title}
                            className="process_card"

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

                            <div className="process_icon">
                                <Icon aria-hidden="true" />
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.desc}</p>

                        </motion.article>
                    );
                })}

            </div>

        </section>
    );
}
