"use client";

import "./aboutus.css";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import TimelineSection from "@/components/TimelineSection";
import OurProcess from "@/components/OurProcess";
import Testimonials from "@/components/Testimonials";

import {
    FaWater,
    FaTools,
    FaStar,
    FaCogs,
    FaFlask,
    FaTrophy,
    FaHistory,
    FaBuilding,
} from "react-icons/fa";

/* ==========================================
   PROJECT IMAGES
========================================== */

const joyland1 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/joyland2.webp";

const joyland2 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/joyland1.webp";

const khoj1 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/khoj1.webp";

const khoj2 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/khoj2.webp";

const khoj3 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/khoj3.webp";

const khoj4 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/khoj4.webp";

const khoj5 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/khoj5.webp";

const khoj6 =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/achievementsProjects/khoj6.webp";

/* ==========================================
   CLIENT LOGOS
========================================== */

const karachigymkhana =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/karachigymkhana.webp";

const abdullahmall =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/abdullahmall.webp";

const asimjofa =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/asimjofa.webp";

const darululoom =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/darululoom.webp";

const dhacollege =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/dhacollege.webp";

const faujifoundation =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/faujifoundation.webp";

const iqrauniversity =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/iqrauniversity.webp";

const joyland =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/joyland-amusement-park.webp";

const rufifarm =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/rufi-farm-house.webp";

const landscape__logo =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/landscape-construction.webp";

const mandviwalla =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/mandviwala.webp";

const principal =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/principle-builders.webp";

const khojresorts =
    "https://poolproducts.s3.ap-southeast-2.amazonaws.com/ourClients/khoj-allana-hub-resorts.webp";

/* ==========================================
   CLIENT DATA
========================================== */

const servingData = [
    { imgSrc: karachigymkhana, title: "Karachi Gym Khana" },
    { imgSrc: abdullahmall, title: "Abdullah Mall Hyderabad" },
    { imgSrc: asimjofa, title: "Asim Jofa" },
    { imgSrc: dhacollege, title: "DHA College" },
    { imgSrc: faujifoundation, title: "Fauji Foundation" },
    { imgSrc: iqrauniversity, title: "Iqra University" },
    { imgSrc: joyland, title: "Joyland" },
    { imgSrc: rufifarm, title: "Rufi Farm" },
    { imgSrc: landscape__logo, title: "Landscape Construction" },
    { imgSrc: mandviwalla, title: "Mandviwalla Motors" },
    { imgSrc: principal, title: "Principal Builders" },
    { imgSrc: khojresorts, title: "Khoj Resorts" },
    { imgSrc: darululoom, title: "Darul Uloom Karachi" },
];

/* ==========================================
   PROJECT DATA
========================================== */

const khojImages = [
    khoj1,
    khoj2,
    khoj3,
    khoj4,
    khoj5,
    khoj6,
];

/* ==========================================
   CORE VALUES
========================================== */

const coreValues = [
    {
        icon: FaHistory,
        title: "Legacy & Experience",
        description:
            "Built on decades of hands-on experience in swimming pool construction, maintenance, repair and spa engineering.",
    },
    {
        icon: FaBuilding,
        title: "Trust & Integrity",
        description:
            "We believe in honest work, transparent communication and long-term relationships with residential and commercial clients.",
    },
    {
        icon: FaTools,
        title: "Technical Expertise",
        description:
            "Our work covers pool plumbing, filtration systems, waterproofing, leakage inspection and equipment installation.",
    },
    {
        icon: FaWater,
        title: "Quality & Durability",
        description:
            "We focus on reliable swimming pool construction, renovation and repair using appropriate materials and engineering methods.",
    },
    {
        icon: FaFlask,
        title: "Water Quality & Hygiene",
        description:
            "Pool water testing, chemical balancing, filtration care and routine cleaning help maintain properly treated swimming pool water.",
    },
    {
        icon: FaCogs,
        title: "Responsibility & Ownership",
        description:
            "We approach every project with attention to technical details, installation quality and ongoing maintenance requirements.",
    },
    {
        icon: FaStar,
        title: "Customer Satisfaction",
        description:
            "We value clear communication, dependable service and long-term customer relationships throughout every project.",
    },
    {
        icon: FaTools,
        title: "Complete Pool Solutions",
        description:
            "From swimming pool construction and renovation to maintenance, equipment supply and installation, we provide integrated pool solutions.",
    },
];

/* ==========================================
   ANIMATION
========================================== */

const storyContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const storyItem = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
            ease: "easeOut",
        },
    },
};

export default function AboutUsClient() {
    const [previewImg, setPreviewImg] = useState(null);

    const shouldReduceMotion = useReducedMotion();

    const animationDuration = shouldReduceMotion ? 0 : 0.55;

    /* ==========================================
       LIGHTBOX KEYBOARD ACCESSIBILITY
    ========================================== */

    useEffect(() => {
        if (!previewImg) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setPreviewImg(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [previewImg]);

    return (
        <main className="aboutus_main">

            {/* ==========================================
               HERO SECTION
            ========================================== */}

            <section
                className="aboutus_section1"
                aria-labelledby="about-page-title"
            >
                <div className="heroImageWrapper">

                    <Image
                        src="https://poolproducts.s3.ap-southeast-2.amazonaws.com/aboutandprojectsPirctures/aboutus-cover-poolcaptain.webp"
                        alt="Swimming pool project by Pool Captain in Karachi, Pakistan"
                        fill
                        priority
                        sizes="100vw"
                        unoptimized
                        style={{
                            objectFit: "cover",
                            objectPosition: "center",
                        }}
                    />

                </div>

                <div className="aboutus_section1_overlay" />

                <motion.div
                    className="aboutus_section1_div1"
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                    }
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: animationDuration,
                    }}
                >

                    <h1
                        className="aboutus_section1_h1"
                        id="about-page-title"
                    >
                        <FaBuilding aria-hidden="true" />

                        About Pool Captain – Swimming Pool Experts in Karachi
                    </h1>

                </motion.div>

            </section>

            {/* ==========================================
               COMPANY STORY
            ========================================== */}

            <section
                className="aboutus_section2"
                aria-labelledby="about-story-title"
            >

                <div className="aboutus_section2_Mdiv">

                    {/* COMPANY IMAGE */}

                    <motion.div
                        className="image_div"
                        initial={
                            shouldReduceMotion
                                ? false
                                : { opacity: 0, x: -40 }
                        }
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}
                        transition={{
                            duration: animationDuration,
                        }}
                    >

                        <Image
                            src="https://poolproducts.s3.ap-southeast-2.amazonaws.com/aboutandprojectsPirctures/pose1.webp"
                            alt="Pool Captain team and swimming pool engineering work"
                            width={650}
                            height={750}
                            quality={85}
                            unoptimized
                            sizes="(max-width: 768px) 100vw, 50vw"
                            style={{
                                width: "100%",
                                height: "auto",
                                objectFit: "cover",
                                borderRadius: "24px",
                            }}
                        />

                    </motion.div>

                    {/* COMPANY STORY */}

                    <motion.div
                        className="paragraph_container"
                        variants={storyContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}
                    >

                        <motion.h2
                            className="aboutus_section2_Mdiv_title"
                            id="about-story-title"
                            variants={storyItem}
                        >
                            <FaHistory aria-hidden="true" />
                            Our Story
                        </motion.h2>

                        <div className="aboutus_section2_Mdiv_paragraph">

                            <motion.p variants={storyItem}>
                                Pool Captain began in the early 1990s as a
                                family business in Karachi, founded with a
                                commitment to honest and dependable swimming
                                pool maintenance services.
                            </motion.p>

                            <motion.p variants={storyItem}>
                                What started as a pool maintenance business
                                gradually expanded through practical
                                experience, customer relationships and a
                                commitment to quality workmanship.
                            </motion.p>

                            <motion.p variants={storyItem}>
                                Over the years, our services grew to include
                                swimming pool construction, renovation,
                                filtration systems, plumbing, leakage
                                inspection and technical equipment
                                installation.
                            </motion.p>

                            <motion.p variants={storyItem}>
                                Today, Pool Captain works on residential
                                swimming pools, commercial facilities and
                                specialist spa projects, bringing together
                                pool engineering, equipment solutions and
                                maintenance expertise across Pakistan.
                            </motion.p>

                        </div>

                    </motion.div>

                </div>

            </section>

            {/* ==========================================
               COMPANY TIMELINE
            ========================================== */}

            <section
                aria-label="Pool Captain company history and milestones"
            >
                <TimelineSection />
            </section>

            {/* ==========================================
               CORE VALUES
            ========================================== */}

            <section
                className="why_choose_section"
                aria-labelledby="about-values-title"
            >

                <motion.div
                    className="why_choose_container"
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
                        duration: animationDuration,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.15,
                    }}
                >

                    <h2
                        className="why_choose_title"
                        id="about-values-title"
                    >
                        <FaStar
                            className="why-choose-PC"
                            aria-hidden="true"
                        />

                        Our Core Values
                    </h2>

                    <p className="why_choose_subtitle">
                        Our values guide how we approach swimming pool
                        construction, maintenance, renovation, water
                        treatment and equipment supply for residential
                        and commercial projects.
                    </p>

                    <div className="why_choose_grid">

                        {coreValues.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.article
                                    className="why_card"
                                    key={item.title}
                                    initial={
                                        shouldReduceMotion
                                            ? false
                                            : {
                                                opacity: 0,
                                                y: 20,
                                            }
                                    }
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.15,
                                    }}
                                    transition={{
                                        duration: animationDuration,
                                        delay: shouldReduceMotion
                                            ? 0
                                            : index * 0.05,
                                    }}
                                >

                                    <Icon
                                        className="why_icon"
                                        aria-hidden="true"
                                    />

                                    <h3 className="why-cards-title">
                                        {item.title}
                                    </h3>

                                    <p>
                                        {item.description}
                                    </p>

                                </motion.article>
                            );
                        })}

                    </div>

                </motion.div>

            </section>

            {/* ==========================================
               ACHIEVEMENTS & PROJECTS
            ========================================== */}

            <section
                className="achievements_section"
                aria-labelledby="about-achievements-title"
            >

                <div className="achievements_header">

                    <h2
                        className="achievements_title"
                        id="about-achievements-title"
                    >
                        <FaTrophy
                            className="achievements_icon"
                            aria-hidden="true"
                        />

                        Selected Swimming Pool & Spa Projects
                    </h2>

                    <p className="achievements_subtitle">
                        Examples of swimming pool, resort and spa
                        engineering projects delivered by Pool Captain.
                    </p>

                </div>

                <div className="achievements_grid">

                    {/* JOYLAND PROJECT */}

                    <article className="achievement_card">

                        <div className="achievement_images_scroll">

                            <button
                                type="button"
                                className="achievement_image_button"
                                onClick={() => setPreviewImg(joyland1)}
                                aria-label="View Joyland Rawalpindi spa project photograph 1"
                            >

                                <Image
                                    src={joyland1}
                                    alt="Joyland Rawalpindi jacuzzi and hydrotherapy spa project by Pool Captain"
                                    width={500}
                                    height={300}
                                    sizes="(max-width: 600px) 85vw, (max-width: 1024px) 45vw, 500px"
                                    unoptimized
                                    loading="lazy"
                                    style={{
                                        width: "100%",
                                        height: "220px",
                                        objectFit: "cover",
                                    }}
                                />

                            </button>

                            <button
                                type="button"
                                className="achievement_image_button"
                                onClick={() => setPreviewImg(joyland2)}
                                aria-label="View Joyland Rawalpindi spa project photograph 2"
                            >

                                <Image
                                    src={joyland2}
                                    alt="Joyland Rawalpindi spa installation by Pool Captain"
                                    width={500}
                                    height={300}
                                    sizes="(max-width: 600px) 85vw, (max-width: 1024px) 45vw, 500px"
                                    unoptimized
                                    loading="lazy"
                                    style={{
                                        width: "100%",
                                        height: "220px",
                                        objectFit: "cover",
                                    }}
                                />

                            </button>

                        </div>

                        <div className="achievement_content">

                            <h3 className="our-achievements-title">
                                Joyland – Rawalpindi
                            </h3>

                            <p>
                                Specialist spa systems, including jacuzzi
                                and hydrotherapy installations.
                            </p>

                        </div>

                    </article>

                    {/* KHOJ RESORT PROJECT */}

                    <article className="achievement_card">

                        <div className="achievement_images_scroll">

                            {khojImages.map((img, index) => (

                                <button
                                    type="button"
                                    className="achievement_image_button"
                                    key={img}
                                    onClick={() => setPreviewImg(img)}
                                    aria-label={`View Khoj Resort project photograph ${index + 1}`}
                                >

                                    <Image
                                        src={img}
                                        alt={`Khoj Resort swimming pool and spa engineering project photograph ${index + 1} by Pool Captain`}
                                        width={500}
                                        height={300}
                                        sizes="(max-width: 600px) 85vw, (max-width: 1024px) 45vw, 500px"
                                        unoptimized
                                        loading="lazy"
                                        style={{
                                            width: "100%",
                                            height: "220px",
                                            objectFit: "cover",
                                        }}
                                    />

                                </button>

                            ))}

                        </div>

                        <div className="achievement_content">

                            <h3 className="our-achievements-title">
                                Khoj Resort
                            </h3>

                            <p>
                                Resort pool maintenance, equipment supply
                                and spa engineering solutions.
                            </p>

                        </div>

                    </article>

                </div>

            </section>

            {/* ==========================================
               OUR PROCESS
            ========================================== */}

            <section aria-label="Our swimming pool project process">
                <OurProcess />
            </section>

            {/* ==========================================
               CUSTOMER TESTIMONIALS
            ========================================== */}

            <section aria-label="Pool Captain customer testimonials">
                <Testimonials />
            </section>

            {/* ==========================================
               ORGANIZATIONS & CLIENTS
            ========================================== */}

            <section
                className="serving_section_1"
                aria-labelledby="about-clients-title"
            >

                <div className="achievements_header">

                    <h2
                        className="achievements_title"
                        id="about-clients-title"
                    >
                        <FaBuilding
                            className="achievements_icon"
                            aria-hidden="true"
                        />

                        Organizations & Clients
                    </h2>

                    <p className="achievements_subtitle">
                        Organizations and businesses we have worked with
                        across our swimming pool and related projects.
                    </p>

                </div>

                <div className="serving_card_container">

                    {servingData.map((data) => (

                        <div
                            key={data.title}
                            className="serving_card"
                        >

                            <Image
                                src={data.imgSrc}
                                alt={`${data.title} logo`}
                                title={data.title}
                                width={170}
                                height={120}
                                sizes="(max-width: 480px) 42vw, (max-width: 768px) 28vw, (max-width: 1024px) 20vw, 170px"
                                unoptimized
                                loading="lazy"
                                style={{
                                    width: "100%",
                                    height: "120px",
                                    objectFit: "contain",
                                }}
                            />

                        </div>

                    ))}

                </div>

            </section>

            {/* ==========================================
               PROJECT IMAGE LIGHTBOX
            ========================================== */}

            {previewImg && (

                <div
                    className="image_preview_overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Project photograph preview"
                    onClick={() => setPreviewImg(null)}
                >

                    <button
                        type="button"
                        className="image_preview_close"
                        aria-label="Close image preview"
                        onClick={() => setPreviewImg(null)}
                    >
                        ×
                    </button>

                    <div
                        onClick={(event) => event.stopPropagation()}
                    >

                        <Image
                            src={previewImg}
                            alt="Pool Captain swimming pool and spa project enlarged photograph"
                            width={1200}
                            height={800}
                            sizes="90vw"
                            unoptimized
                            style={{
                                width: "90vw",
                                maxWidth: "1200px",
                                height: "auto",
                                maxHeight: "85vh",
                                objectFit: "contain",
                            }}
                        />

                    </div>

                </div>

            )}

        </main>
    );
}