"use client";

import "../styles/CustomPoolSolutions.css";

import { motion, useReducedMotion } from "framer-motion";

import {
  FaWhatsapp,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaCogs,
  FaArrowRight,
} from "react-icons/fa";

const contactOptions = [
  {
    title: "WhatsApp",
    description: "Discuss your swimming pool project directly.",
    href: "https://wa.me/923002538642",
    icon: FaWhatsapp,
    className: "whatsapp",
    external: true,
    label: "Contact Pool Captain on WhatsApp",
  },
  {
    title: "Email Us",
    description: "Send your project requirements and enquiries.",
    href: "mailto:info@poolcaptain.pk",
    icon: FaEnvelope,
    className: "email",
    external: false,
    label: "Email Pool Captain",
  },
  {
    title: "Facebook",
    description: "Explore our company updates and activities.",
    href: "https://www.facebook.com/PoolCont/photos/",
    icon: FaFacebook,
    className: "facebook",
    external: true,
    label: "Visit Pool Captain on Facebook",
  },
  {
    title: "Instagram",
    description: "Discover swimming pool projects and ideas.",
    href: "https://www.instagram.com/poolcaptain0/",
    icon: FaInstagram,
    className: "instagram",
    external: true,
    label: "Visit Pool Captain on Instagram",
  },
  {
    title: "LinkedIn",
    description: "Connect with our professional network.",
    href: "https://linkedin.com/poolcaptain",
    icon: FaLinkedin,
    className: "linkedin",
    external: true,
    label: "Visit Pool Captain on LinkedIn",
  },
];

export default function CustomPoolSolution() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="custom_solution_section"
      aria-labelledby="custom-solution-heading"
    >
      <div className="custom_solution_container">

        {/* SECTION INTRODUCTION */}

        <motion.div
          className="custom_solution_header"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >

          <div className="custom_solution_topline">
            <span className="custom_solution_line" />
            <span>POOL CAPTAIN</span>
            <span className="custom_solution_line" />
          </div>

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
            Beyond Standard Pool Solutions.
            <span> Engineered Around Your Vision.</span>
          </h2>

          <p>
            Every swimming pool project has its own requirements.
            Whether you need a customized swimming pool, jacuzzi,
            spa, sauna, steam room or specialized water treatment
            solution, our team is ready to discuss your project
            and provide professional guidance.
          </p>

          <div className="custom_subtext">
            <span className="custom_subtext_dot" />
            Let's discuss your next project.
          </div>

        </motion.div>

        {/* CONTACT CARDS */}

        <motion.nav
          className="custom_solution_grid"
          aria-label="Contact Pool Captain and social media profiles"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            delay: shouldReduceMotion ? 0 : 0.1,
          }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
        >

          {contactOptions.map((option) => {
            const Icon = option.icon;

            return (
              <a
                key={option.className}
                href={option.href}
                className={`custom_card ${option.className}`}
                aria-label={option.label}
                target={
                  option.external ? "_blank" : undefined
                }
                rel={
                  option.external
                    ? "noopener noreferrer"
                    : undefined
                }
              >

                <div className="custom_card_top">

                  <div className="custom_card_icon_wrap">
                    <Icon
                      className="custom_card_icon"
                      aria-hidden="true"
                    />
                  </div>

                  <FaArrowRight
                    className="custom_card_arrow"
                    aria-hidden="true"
                  />

                </div>

                <div className="custom_card_content">

                  <h3>{option.title}</h3>

                  <p>{option.description}</p>

                </div>

                <span className="custom_card_bottom_line" />

              </a>
            );
          })}

        </motion.nav>

        {/* BOTTOM BRAND MESSAGE */}

        <div className="custom_solution_footer">

          <span className="custom_footer_decoration" />

          <p>
            Professional Swimming Pool Construction,
            Equipment & Maintenance
          </p>

          <span className="custom_footer_decoration" />

        </div>

      </div>
    </section>
  );
}