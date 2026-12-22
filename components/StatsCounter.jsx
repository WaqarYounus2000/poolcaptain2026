"use client";

import "../styles/StatsCounter.css";

import { Container, Box, Typography } from "@mui/material";
import CountUp from "react-countup";
import { motion, useReducedMotion } from "framer-motion";

const stats = [
  {
    number: 35,
    suffix: "+",
    label: "Years of Experience",
    description:
      "Experience in swimming pool construction, maintenance and equipment solutions.",
  },
  {
    number: 300,
    suffix: "+",
    label: "Projects Completed",
    description:
      "Residential and commercial swimming pool projects.",
  },
  {
    number: 500,
    suffix: "+",
    label: "Clients Served",
    description:
      "Customers served through swimming pool products and services.",
  },
  {
    number: 24,
    suffix: "/7",
    label: "Customer Support",
    description:
      "Assistance for swimming pool enquiries and customer support.",
  },
];

export default function StatsCounter() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Box
      component="section"
      className="statsSection"
      aria-labelledby="stats-heading"
    >
      <Container maxWidth="lg">

        {/* SECTION HEADER */}
        <Box className="statsHeader">

          <Typography
            component="span"
            className="statsEyebrow"
          >
            Experience & Achievements
          </Typography>

          <Typography
            component="h2"
            id="stats-heading"
            className="statsTitle"
          >
            Our Achievements in the Swimming Pool Industry
          </Typography>

          <Box className="statsDivider" />

          <Typography
            component="p"
            className="statsSub"
          >
            Pool Captain brings experience in swimming pool construction,
            maintenance and equipment supply in Karachi, Pakistan.
          </Typography>

        </Box>

        {/* STATISTICS GRID */}
        <Box className="statsGrid">

          {stats.map((item) => (

            <motion.article
              key={item.label}
              className="statsCard"
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25 }}
              aria-label={`${item.number}${item.suffix} ${item.label}`}
            >

              {/* ANIMATED NUMBER */}
              <Typography
                component="p"
                className="statsNumber"
                aria-hidden="true"
              >
                <CountUp
                  end={item.number}
                  duration={shouldReduceMotion ? 0 : 2.5}
                  suffix={item.suffix}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </Typography>

              {/* ACCESSIBLE STATIC NUMBER */}
              <span className="srOnly">
                {item.number}{item.suffix} {item.label}
              </span>

              {/* STATISTIC TITLE */}
              <Typography
                component="h3"
                className="statsLabel"
              >
                {item.label}
              </Typography>

              {/* DESCRIPTION */}
              <Typography
                component="p"
                className="statsDescription"
              >
                {item.description}
              </Typography>

            </motion.article>

          ))}

        </Box>

      </Container>
    </Box>
  );
}