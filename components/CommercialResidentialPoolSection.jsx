"use client";

import Link from "next/link";

import "../styles/CommercialResidentialPoolSection.css";

import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import ApartmentIcon from "@mui/icons-material/Apartment";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import EngineeringIcon from "@mui/icons-material/Engineering";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import VerifiedIcon from "@mui/icons-material/Verified";

const services = [
  {
    icon: <ApartmentIcon />,
    title: "Commercial Pool Maintenance",
    desc: "Pool cleaning, water treatment and equipment inspection for hotels, clubs, schools, gyms and other commercial facilities.",
  },
  {
    icon: <HomeWorkIcon />,
    title: "Residential Pool Maintenance",
    desc: "Regular cleaning, water testing and filtration maintenance for private homes, villas and residential pools.",
  },
  {
    icon: <WaterDropIcon />,
    title: "Pool Water Treatment",
    desc: "Water testing, chlorine balancing, algae removal and treatment to maintain clean and balanced pool water.",
  },
  {
    icon: <EngineeringIcon />,
    title: "Pool Equipment Inspection",
    desc: "Inspection and servicing of pumps, sand filters, multiport valves and circulation systems.",
  },
  {
    icon: <CleaningServicesIcon />,
    title: "Swimming Pool Cleaning",
    desc: "Routine vacuuming, brushing, surface cleaning and debris removal for swimming pools.",
  },
  {
    icon: <VerifiedIcon />,
    title: "Professional Maintenance Team",
    desc: "Technical support for pool maintenance, cleaning, equipment servicing and water treatment.",
  },
];

export default function CommercialResidentialPoolSection() {
  return (
    <Box
      component="section"
      className="maintenanceWrapper"
      aria-labelledby="maintenance-section-title"
    >
      {/* BACKGROUND OVERLAY */}
      <Box
        className="maintenanceOverlay"
        aria-hidden="true"
      />

      <Container
        maxWidth="lg"
        className="maintenanceContainer"
      >

        {/* SECTION HEADER */}

        <Box className="maintenanceHeader">

          <Typography
            component="span"
            className="maintenanceEyebrow"
          >
            RESIDENTIAL & COMMERCIAL SERVICES
          </Typography>

          <Typography
            component="h2"
            id="maintenance-section-title"
            className="maintenanceTitle"
          >
            Commercial & Residential Swimming Pool Maintenance
          </Typography>

          <Box className="maintenanceDivider" />

          <Typography
            component="p"
            className="maintenanceSubtitle"
          >
            Professional swimming pool cleaning, water treatment,
            equipment inspection and maintenance for residential
            and commercial pools in Karachi.
          </Typography>

        </Box>

        {/* SERVICE CARDS */}

        <Box className="maintenanceGrid">

          {services.map((item) => (

            <Box
              component="article"
              className="maintenanceCard"
              key={item.title}
            >

              <Box
                className="maintenanceIcon"
                aria-hidden="true"
              >
                {item.icon}
              </Box>

              <Typography
                component="h3"
                className="maintenanceCardTitle"
              >
                {item.title}
              </Typography>

              <Typography
                component="p"
                className="maintenanceCardDesc"
              >
                {item.desc}
              </Typography>

            </Box>

          ))}

        </Box>

        {/* SHORT SEO CONTENT */}

        <Box className="seoSection">

          <Typography
            component="h3"
            className="seoHeading"
          >
            Swimming Pool Maintenance Services in Karachi
          </Typography>

          <Typography
            component="p"
            className="seoText"
          >
            Pool Captain provides residential and commercial swimming
            pool maintenance in Karachi, including DHA, Clifton and
            surrounding areas. Our services cover pool vacuuming,
            cleaning, water testing, chemical balancing, filtration
            maintenance and equipment repairs.
          </Typography>

          {/* INTERNAL LINK */}

          <Link
            href="/pool-services/pool-maintenance"
            className="maintenanceBtn"
            aria-label="Explore swimming pool maintenance services"
          >
            Explore Pool Maintenance Services
            <span aria-hidden="true"> →</span>
          </Link>

        </Box>

      </Container>
    </Box>
  );
}