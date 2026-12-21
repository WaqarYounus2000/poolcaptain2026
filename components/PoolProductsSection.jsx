"use client";

import React from "react";
import Link from "next/link";

import "@/styles/PoolProductsSection.css";

import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
} from "@mui/material";

import WaterDropIcon from "@mui/icons-material/WaterDrop";
import TuneIcon from "@mui/icons-material/Tune";
import VerifiedIcon from "@mui/icons-material/Verified";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

import WaterIcon from "@mui/icons-material/Water";
import SettingsInputComponentIcon from "@mui/icons-material/SettingsInputComponent";
import OpacityIcon from "@mui/icons-material/Opacity";
import HighlightIcon from "@mui/icons-material/Highlight";

import ReadMore from "./ReadMore";

/* ==========================================
   POOL CAPTAIN - SWIMMING POOL PRODUCTS
   CLASSIC LUXURY DESIGN
========================================== */

const products = [
  {
    number: "01",
    title: "Swimming Pool Pumps",
    desc: "Swimming pool circulation pumps for efficient water movement, filtration and reliable pool operation. Suitable for residential and commercial swimming pools.",
    img: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/lx-pump.webp",
    alt: "Swimming pool circulation pump supplied by Pool Captain",
    icon: <SettingsInputComponentIcon />,
  },
  {
    number: "02",
    title: "Swimming Pool Sand Filters",
    desc: "Sand filters and filtration equipment designed to remove suspended impurities and support effective swimming pool water filtration.",
    img: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/fivestar-filter-2.webp",
    alt: "Swimming pool sand filter and filtration equipment",
    icon: <WaterIcon />,
  },
  {
    number: "03",
    title: "Swimming Pool Chemicals",
    desc: "Water treatment chemicals for chlorine management, pH balancing and algae control to help maintain appropriate swimming pool water quality.",
    img: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/pool-chemicals/chemical-cover.webp",
    alt: "Swimming pool water treatment and maintenance chemicals",
    icon: <OpacityIcon />,
  },
  {
    number: "04",
    title: "Underwater Swimming Pool Lights",
    desc: "LED underwater swimming pool lights for attractive pool illumination, with lighting options for residential and commercial pool installations.",
    img: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/lights/light-rgb.webp",
    alt: "RGB LED underwater swimming pool light",
    icon: <HighlightIcon />,
  },
  {
    number: "05",
    title: "Swimming Pool Cleaning Equipment",
    desc: "Pool cleaning accessories and maintenance equipment, including vacuuming tools and essential cleaning products for swimming pool care.",
    img: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/cleaning-products/pool-cleaning-cover.webp",
    alt: "Swimming pool cleaning equipment and vacuuming accessories",
    icon: <TuneIcon />,
  },
  {
    number: "06",
    title: "Swimming Pool Ladders & Accessories",
    desc: "Stainless steel swimming pool ladders and essential accessories for convenient pool access and practical swimming pool installations.",
    img: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/pool-accessories/pool-accessories-cover.webp",
    alt: "Swimming pool ladders and accessories",
    icon: <WaterDropIcon />,
  },
];

/* ==========================================
   PRODUCT SUPPLY FEATURES
========================================== */

const features = [
  {
    icon: <VerifiedIcon />,
    title: "Quality Pool Equipment",
  },
  {
    icon: <TuneIcon />,
    title: "Reliable Pool Technology",
  },
  {
    icon: <SettingsInputComponentIcon />,
    title: "Installation Support",
  },
  {
    icon: <LocalShippingIcon />,
    title: "Delivery Across Karachi",
  },
];

/* ==========================================
   ITEMLIST STRUCTURED DATA
========================================== */

const productsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://poolcaptain.pk/#pool-products",
  name: "Swimming Pool Products and Equipment in Karachi",
  description:
    "Swimming pool pumps, sand filters, water treatment chemicals, underwater LED lights, cleaning equipment and accessories supplied by Pool Captain in Karachi, Pakistan.",
  url: "https://poolcaptain.pk/#pool-products",
  numberOfItems: products.length,
  itemListElement: products.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Thing",
      name: item.title,
      description: item.desc,
      image: item.img,
    },
  })),
};

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function PoolProductsSection() {
  return (
    <Box
      component="section"
      className="productsWrapper"
      id="pool-products"
      aria-labelledby="pool-products-heading"
    >
      {/* =================================
          PRODUCTS HERO
      ================================= */}

      <Box component="header" className="productsHero">
        <Box className="heroOverlay" aria-hidden="true" />

        <Container maxWidth="lg" className="heroContent">
          <span className="heroEyebrow">
            POOL EQUIPMENT &amp; SUPPLIES
          </span>

          <Typography
            component="h2"
            className="heroTitle"
            id="pool-products-heading"
          >
            Swimming Pool Equipment &amp; Products in Karachi
          </Typography>

          <span className="heroDivider" aria-hidden="true" />

          <Typography component="p" className="heroSubtitle">
            Pool Captain supplies swimming pool pumps, sand filters,
            water treatment chemicals, underwater LED lights, cleaning
            equipment and pool accessories in Karachi, Pakistan. Explore
            practical equipment and filtration solutions for residential
            and commercial swimming pools, with professional installation
            support.
          </Typography>
        </Container>
      </Box>

      {/* =================================
          PRODUCT SUPPLY FEATURES
      ================================= */}

      <Container maxWidth="xl">
        <Box className="featureGrid">
          {features.map((item) => (
            <Box className="featureItem" key={item.title}>
              <Box className="featureBox">
                <Box className="featureIcon" aria-hidden="true">
                  {item.icon}
                </Box>

                <Typography component="p" className="featureTitle">
                  {item.title}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      {/* =================================
          PRODUCT CATEGORIES
      ================================= */}

      <Container maxWidth="xl">
        <Box className="sectionHeader">
          <span className="sectionEyebrow">
            OUR PRODUCT RANGE
          </span>

          <Typography component="h3" className="sectionTitle">
            Our Swimming Pool Products
          </Typography>

          <span className="sectionDivider" aria-hidden="true" />

          <Typography component="p" className="sectionSubtitle">
            Explore our range of swimming pool pumps, filtration systems,
            water treatment chemicals, underwater lighting, cleaning
            equipment and accessories for pool operation and maintenance.
          </Typography>
        </Box>

        {/* PRODUCT CARDS */}

        <Box className="productsGrid">
          {products.map((item) => (
            <Card className="productCard" key={item.number}>
              {/* PRODUCT IMAGE */}

              <Box className="productImageWrapper">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="productImage"
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="420"
                />

                <span className="productNumber">
                  {item.number}
                </span>
              </Box>

              {/* PRODUCT CONTENT */}

              <CardContent className="productContent">
                <Box className="productIcon" aria-hidden="true">
                  {item.icon}
                </Box>

                <Typography component="h4" className="productTitle">
                  {item.title}
                </Typography>

                <Typography component="p" className="productDesc">
                  {item.desc}
                </Typography>

                <Link
                  href="/contact"
                  className="productLink"
                  aria-label={`Enquire about ${item.title}`}
                >
                  Enquire Now
                  <span aria-hidden="true">→</span>
                </Link>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* =================================
            VIEW ALL PRODUCTS
        ================================= */}

        <Box className="viewAllWrapper">
          <Link
            href="/pool-products"
            className="viewAllBtn"
            aria-label="View all swimming pool products supplied by Pool Captain"
          >
            View All Products
            <span aria-hidden="true">→</span>
          </Link>
        </Box>

        {/* =================================
            SEO CONTENT
        ================================= */}

        <Box
          component="section"
          className="seoSection"
          aria-labelledby="pool-equipment-seo-heading"
        >
          <span className="seoEyebrow">
            POOL EQUIPMENT &amp; SOLUTIONS
          </span>

          <Typography
            component="h2"
            className="seoHeading-title"
            id="pool-equipment-seo-heading"
          >
            Swimming Pool Equipment Supplier in Karachi
          </Typography>

          <span className="seoDivider" aria-hidden="true" />

          <Box className="seoText-paragraph">
            <ReadMore
              text={`Pool Captain supplies swimming pool equipment in Karachi, Pakistan, including pool pumps, sand filters, water treatment chemicals, underwater LED lights, cleaning equipment, stainless steel ladders and swimming pool accessories. We provide equipment and filtration solutions for residential, commercial and luxury swimming pools.

Our swimming pool equipment range supports essential pool operations, including water circulation, mechanical filtration, cleaning, water treatment and underwater lighting. Whether you are constructing a new swimming pool, upgrading an existing filtration system or looking for replacement equipment, we provide practical swimming pool equipment solutions with professional installation support.

We also assist with swimming pool maintenance requirements, including pool cleaning equipment, vacuuming accessories, filtration components and water treatment products. Our aim is to help swimming pool owners maintain efficient circulation, appropriate water quality and reliable pool operation.

Contact Pool Captain for swimming pool pumps, filters, cleaning accessories and equipment supply in Karachi.`}
              maxLength={400}
            />
          </Box>
        </Box>
      </Container>

      {/* =================================
          STRUCTURED DATA
      ================================= */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productsSchema).replace(/</g, "\\u003c"),
        }}
      />
    </Box>
  );
}