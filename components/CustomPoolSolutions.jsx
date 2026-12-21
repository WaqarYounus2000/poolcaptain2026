"use client";

import "../styles/CustomPoolSolutions.css";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaWhatsapp,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaCogs,
} from "react-icons/fa";

export default function CustomPoolSolution() {
  const shouldReduceMotion = useReducedMotion();

  const contactOptions = [
    {
      title: "WhatsApp",
      description: "Quick response on WhatsApp",
      href: "https://wa.me/923002538642",
      icon: FaWhatsapp,
      className: "whatsapp",
      external: true,
      label: "Contact Pool Captain on WhatsApp",
    },
    {
      title: "Email Us",
      description: "Send your project details",
      href: "mailto:info@poolcaptain.pk",
      icon: FaEnvelope,
      className: "email",
      external: false,
      label: "Email Pool Captain",
    },
    {
      title: "Facebook",
      description: "Follow our updates",
      href: "https://www.facebook.com/PoolCont/photos/",
      icon: FaFacebook,
      className: "facebook",
      external: true,
      label: "Visit Pool Captain on Facebook",
    },
    {
      title: "Instagram",
      description: "See our projects",
      href: "https://www.instagram.com/poolcaptain0/",
      icon: FaInstagram,
      className: "instagram",
      external: true,
      label: "Visit Pool Captain on Instagram",
    },
    {
      title: "LinkedIn",
      description: "Professional profile",
      href: "https://linkedin.com/poolcaptain",
      icon: FaLinkedin,
      className: "linkedin",
      external: true,
      label: "Visit Pool Captain on LinkedIn",
    },
  ];

  return (
    <section
      className="custom_solution_section"
      aria-labelledby="custom-solution-heading"
    >
      <motion.div
        className="custom_solution_container"
        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
                y: 30,
              }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.7,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
      >
        {/* SECTION HEADING */}

        <div className="custom_solution_header">

          <div
            className="custom_icon_box"
            aria-hidden="true"
          >
            <FaCogs />
          </div>

          <span className="custom_solution_eyebrow">
            PERSONALIZED POOL ENGINEERING
          </span>

          <h2 id="custom-solution-heading">
            Custom Swimming Pool & Spa Solutions
          </h2>

          <p>
            If your required service is not listed in our swimming pool,
            spa, sauna or steam room services, our team can discuss
            customized engineering solutions for your project.
            Contact Pool Captain in Karachi for swimming pool
            consultation and project guidance.
          </p>

          <span className="custom_subtext">
            Contact us for a free consultation and project guidance.
          </span>

        </div>

        {/* CONTACT OPTIONS */}

        <nav
          className="custom_solution_grid"
          aria-label="Contact Pool Captain and social media profiles"
        >

          {contactOptions.map((option) => {
            const Icon = option.icon;

            return (
              <a
                key={option.className}
                href={option.href}
                className={`custom_card ${option.className}`}
                aria-label={option.label}
                target={option.external ? "_blank" : undefined}
                rel={
                  option.external
                    ? "noopener noreferrer"
                    : undefined
                }
              >

                <Icon
                  className="custom_card_icon"
                  aria-hidden="true"
                />

                <h3>
                  {option.title}
                </h3>

                <p>
                  {option.description}
                </p>

              </a>
            );
          })}

        </nav>

      </motion.div>
    </section>
  );
}