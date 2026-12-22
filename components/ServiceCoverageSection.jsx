"use client";

import Link from "next/link";
import "../styles/serviceCoverage.css";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaMapMarkerAlt,
  FaSwimmingPool,
  FaTools,
  FaWater,
  FaCogs,
} from "react-icons/fa";

const coverageServices = [
  {
    icon: <FaMapMarkerAlt aria-hidden="true" />,
    title: "Swimming Pool Service Areas",
    description:
      "Pool Captain provides swimming pool services across Karachi, including DHA, Clifton, Bahria Town Karachi, Scheme 33, Gulshan-e-Iqbal and surrounding residential and commercial areas.",
  },
  {
    icon: <FaTools aria-hidden="true" />,
    title: "Pool Construction & Renovation",
    description:
      "Swimming pool construction, renovation, leakage inspection, tile replacement, waterproofing and structural repairs for residential and commercial swimming pools.",
  },
  {
    icon: <FaWater aria-hidden="true" />,
    title: "Pool Maintenance & Water Treatment",
    description:
      "Swimming pool cleaning, vacuuming, water testing, chemical balancing, chlorine treatment and algae removal to help maintain clean and properly balanced pool water.",
  },
  {
    icon: <FaCogs aria-hidden="true" />,
    title: "Pool Equipment & Spa Installation",
    description:
      "Supply, installation and servicing of swimming pool pumps, sand filters, filtration systems, heat pumps, jacuzzi equipment, sauna and steam room systems.",
  },
];

export default function ServiceCoverageSection() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: shouldReduceMotion ? 0 : 0.5 },
  };

  return (
    <section
      className="service_coverage_section"
      aria-labelledby="service-coverage-title"
    >
      {/* SECTION HEADER */}
      <motion.div
        className="service_coverage_header"
        {...reveal}
      >
        <span className="service_coverage_eyebrow">
          OUR SERVICE COVERAGE
        </span>

        <h2 id="service-coverage-title">
          <FaSwimmingPool aria-hidden="true" />
          Swimming Pool Services Across Karachi & Surrounding Areas
        </h2>

        <span className="service_coverage_divider" />

        <p>
          Pool Captain provides swimming pool construction, maintenance,
          repair, renovation, waterproofing, filtration system installation
          and equipment servicing across Karachi, Pakistan. We work with
          residential properties, commercial facilities, hotels, clubs and
          private swimming pool projects.
        </p>
      </motion.div>

      {/* SERVICE COVERAGE CARDS */}
      <div className="service_coverage_grid">
        {coverageServices.map((item, index) => (
          <motion.article
            className="coverage_card"
            key={item.title}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.07,
            }}
          >
            <div className="coverage_icon" aria-hidden="true">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </motion.article>
        ))}
      </div>

      {/* SUPPORTING CONTENT */}
      <motion.div
        className="service_coverage_footer"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
      >
        <h3>
          Swimming Pool Contractors & Maintenance Services in Karachi
        </h3>

        <p>
          Whether you are planning a new swimming pool, require equipment
          installation or need ongoing pool maintenance, Pool Captain
          provides solutions for residential and commercial requirements.
          Our services include pool construction, cleaning, filtration,
          water treatment, repairs and equipment servicing. Contact our
          team to discuss your swimming pool project or maintenance needs
          in Karachi.
        </p>

        <Link
          href="/contact"
          className="service_coverage_btn"
          aria-label="Contact Pool Captain for swimming pool services in Karachi"
        >
          Contact Pool Captain
          <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </section>
  );
}