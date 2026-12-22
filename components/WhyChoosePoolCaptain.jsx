"use client";

import "../styles/WhyChoosePoolCaptain.css";

import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EngineeringIcon from "@mui/icons-material/Engineering";
import VerifiedIcon from "@mui/icons-material/Verified";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import WaterIcon from "@mui/icons-material/Water";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import HandshakeIcon from "@mui/icons-material/Handshake";
import PublicIcon from "@mui/icons-material/Public";

const features = [
  {
    icon: <EngineeringIcon />,
    title: "35+ Years of Experience",
    desc: "Experience in swimming pool construction, installation and maintenance.",
  },
  {
    icon: <VerifiedIcon />,
    title: "Technical Expertise",
    desc: "Professional knowledge of filtration, plumbing, waterproofing and pool equipment.",
  },
  {
    icon: <WaterIcon />,
    title: "Complete Pool Solutions",
    desc: "Construction, maintenance, cleaning, repairs and equipment supply.",
  },
  {
    icon: <BuildCircleIcon />,
    title: "Modern Pool Technology",
    desc: "Practical solutions using modern filtration, circulation and heating systems.",
  },
  {
    icon: <SupportAgentIcon />,
    title: "Technical Assistance",
    desc: "Support for pool maintenance, equipment troubleshooting and repairs.",
  },
  {
    icon: <HandshakeIcon />,
    title: "Long-Term Relationships",
    desc: "Reliable services and ongoing support for residential and commercial clients.",
  },
  {
    icon: <PublicIcon />,
    title: "Karachi & Beyond",
    desc: "Swimming pool services in Karachi and projects in other areas of Pakistan.",
  },
  {
    icon: <CheckCircleIcon />,
    title: "Quality Workmanship",
    desc: "Careful installation, durable materials and attention to finishing details.",
  },
];

export default function WhyChoosePoolCaptain() {
  return (
    <Box
      component="section"
      className="whyWrapper"
      aria-labelledby="why-pool-captain-heading"
    >
      <Container maxWidth="lg">

        {/* SECTION HEADER */}

        <Box className="whyHeader">

          <Typography component="span" className="whyEyebrow">
            THE POOL CAPTAIN ADVANTAGE
          </Typography>

          <Typography
            component="h2"
            className="whyTitle"
            id="why-pool-captain-heading"
          >
            Why Choose Pool Captain?
          </Typography>

          <Box className="whyDivider" />

          <Typography component="p" className="whySubtitle">
            From swimming pool construction to maintenance and equipment
            supply, we provide practical solutions backed by technical
            expertise and quality workmanship.
          </Typography>

        </Box>

        {/* FEATURES GRID */}

        <Box className="whyGrid">

          {features.map((item) => (
            <Card
              className="whyCard"
              component="article"
              key={item.title}
              elevation={0}
            >
              <CardContent className="whyContent">

                <Box className="whyIcon" aria-hidden="true">
                  {item.icon}
                </Box>

                <Typography
                  component="h3"
                  className="whyCardTitle"
                >
                  {item.title}
                </Typography>

                <Typography
                  component="p"
                  className="whyCardDesc"
                >
                  {item.desc}
                </Typography>

              </CardContent>
            </Card>
          ))}

        </Box>

        {/* SHORT SEO CONTENT */}

        <Box
          component="div"
          className="whySeo"
        >
          <Typography
            component="h3"
            className="whySeoTitle"
          >
            Swimming Pool Contractors in Karachi
          </Typography>

          <Typography
            component="p"
            className="whySeoText"
          >
            Pool Captain provides swimming pool construction,
            renovation, filtration installation, maintenance and
            equipment supply in Karachi, Pakistan. Our services
            include residential and commercial pools, swimming pool
            pumps and filters, water treatment, cleaning and technical
            repairs, serving areas including DHA and Clifton.
          </Typography>
        </Box>

      </Container>
    </Box>
  );
}