"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import PoolServicesIntro from "@/components/PoolServicesIntro";

import styles from "./ServicesClient.module.css";

export default function ServicesClient({ services = [] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={styles.servicesPage}>
      {/* HERO SECTION */}
      <section
        className={styles.servicesHeroSection}
        aria-labelledby="services-page-title"
      >
        <div className={styles.servicesHeroImageWrapper}>
          <Image
            src="https://poolservicesimages.s3.ap-southeast-2.amazonaws.com/pool-services-cover.webp"
            alt="Swimming pool services, construction and maintenance by Pool Captain in Karachi"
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

        <div
          className={styles.servicesHeroOverlay}
          aria-hidden="true"
        />

        <motion.div
          className={styles.servicesHeroContent}
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
          }}
        >
          <span className={styles.servicesHeroEyebrow}>
            POOL CAPTAIN | KARACHI, PAKISTAN
          </span>

          <h1 id="services-page-title">
            Swimming Pool Services in Karachi, Pakistan
          </h1>

          <p>
            Construction • Maintenance • Repair • Chemicals • Equipment Supply
            • Spa Solutions
          </p>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <PoolServicesIntro />

      {/* SERVICE CATEGORIES INTRODUCTION */}
      <section
        className={styles.sectionHeader}
        aria-labelledby="services-categories-heading"
      >
        <span className={styles.sectionEyebrow}>
          OUR SERVICES
        </span>

        <h2 id="services-categories-heading">
          Browse Our Pool Services Categories
        </h2>

        <p>
          Explore swimming pool care solutions including construction,
          cleaning, maintenance, repairs, chemical balancing and equipment
          servicing. Our services are designed to support long-term pool
          performance, proper water treatment and reliable operation.
        </p>
      </section>
    </div>
  );
}