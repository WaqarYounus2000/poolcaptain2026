import ProductsClient from "./ProductsClient.jsx";
import CategoryCard from "@/components/CategoryCard";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import BrandSlider from "@/components/BrandSlider";
import FAQComponent from "@/components/FAQComponent";
import { poolproductsfaqs } from "@/data/poolproductsfaqs";
import CustomPoolSolutions from "@/components/CustomPoolSolutions";

import styles from "./ProductsClient.module.css";

export const dynamic = "force-dynamic";

const SITE_URL = "https://poolcaptain.pk";


// ==========================================
// SEO METADATA
// ==========================================

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Swimming Pool Products & Equipment in Karachi | Pool Captain",

  description:
    "Explore swimming pool pumps, filters, chemicals, cleaning accessories, underwater lights and heating equipment supplied by Pool Captain in Karachi, Pakistan.",

  alternates: {
    canonical: "/pool-products",
  },

  keywords: [
    "swimming pool products Karachi",
    "swimming pool equipment Karachi",
    "pool equipment supplier Karachi",
    "swimming pool pumps Karachi",
    "swimming pool filters Karachi",
    "pool cleaning chemicals Karachi",
    "pool cleaning accessories Karachi",
    "pool maintenance equipment Karachi",
    "underwater swimming pool lights Karachi",
    "swimming pool heaters Karachi",
    "pool heat pumps Karachi",
    "pool filtration systems Karachi",
    "swimming pool equipment Pakistan",
    "pool accessories DHA Karachi",
    "swimming pool products Pakistan",
  ],

  openGraph: {
    title:
      "Swimming Pool Products & Equipment in Karachi | Pool Captain",

    description:
      "Browse swimming pool equipment, pumps, filters, chemicals, cleaning accessories, lighting and heating solutions from Pool Captain.",

    url: `${SITE_URL}/pool-products`,

    siteName: "Pool Captain",

    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Swimming Pool Products and Equipment - Pool Captain",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Swimming Pool Products & Equipment in Karachi | Pool Captain",

    description:
      "Swimming pool pumps, filters, chemicals, cleaning accessories and heating equipment in Karachi.",

    images: ["/og-image.jpg"],
  },
};


// ==========================================
// DATABASE
// ==========================================

async function getCategories() {
  await connectDB();

  const categories = await Category.find(
    {},
    {
      _id: 1,
      slug: 1,
      name: 1,
      image: 1,
      shortDescription: 1,
    }
  ).lean();

  return categories.map((category) => ({
    ...category,
    _id: category._id.toString(),
  }));
}


// ==========================================
// STRUCTURED DATA
// ==========================================

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}


// ==========================================
// PAGE
// ==========================================

export default async function PoolProductsPage() {
  const categories = await getCategories();


  // Dynamic category structured data

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",

    name: "Swimming Pool Product Categories",

    description:
      "Swimming pool equipment and product categories supplied by Pool Captain.",

    itemListElement: categories.map((category, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: category.name,
    })),
  };


  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Swimming Pool Products",
        item: `${SITE_URL}/pool-products`,
      },
    ],
  };


  return (
    <>

      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(categorySchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(breadcrumbSchema),
        }}
      />


      {/* HERO AND PRODUCT INTRODUCTION */}

      <ProductsClient categories={categories} />


 


      {/* ======================================
          FAQ
      ====================================== */}

      <FAQComponent faqs={poolproductsfaqs} />


      {/* ======================================
          CUSTOM SOLUTIONS
      ====================================== */}

      <CustomPoolSolutions />

    </>
  );
}