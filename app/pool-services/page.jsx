import ServicesClient from "./ServicesClient";
import connectDB from "../../lib/mongodb";
import Service from "../../models/Service";
import FAQComponent from "@/components/FAQComponent";

import styles from "./ServicesClient.module.css";
import CategoryCardServices from "@/components/CategoryCardServices";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import CustomPoolSolutions from "@/components/CustomPoolSolutions";
import { poolservicesfaqs } from "@/data/poolservicesfaqs";

const SITE_URL = "https://poolcaptain.pk";
const PAGE_URL = `${SITE_URL}/pool-services`;

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Swimming Pool Services in Karachi | Construction, Maintenance & Repair",

  description:
    "Explore swimming pool services in Karachi by Pool Captain, including pool construction, maintenance, repairs, filtration systems, water treatment, chemicals and equipment supply.",

  alternates: {
    canonical: "/pool-services",
  },

  keywords: [
    "swimming pool services Karachi",
    "swimming pool construction Karachi",
    "pool construction company Karachi",
    "swimming pool maintenance Karachi",
    "pool repair Karachi",
    "pool renovation Karachi",
    "pool filtration system Karachi",
    "pool equipment supplier Karachi",
    "pool cleaning services Karachi",
    "pool water treatment Karachi",
    "pool chemicals Karachi",
    "pool leak detection Karachi",
    "swimming pool waterproofing Karachi",
    "jacuzzi installation Karachi",
    "spa construction Karachi",
    "residential swimming pool services Karachi",
    "commercial swimming pool services Karachi",
    "pool pump installation Karachi",
    "swimming pool contractor Karachi",
  ],

  openGraph: {
    title: "Swimming Pool Services in Karachi | Pool Captain",
    description:
      "Swimming pool construction, maintenance, repair, filtration, water treatment and equipment supply services in Karachi, Pakistan.",
    url: PAGE_URL,
    siteName: "Pool Captain",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pool Captain swimming pool services in Karachi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Swimming Pool Services in Karachi | Pool Captain",
    description:
      "Explore swimming pool construction, maintenance, repair and equipment services in Karachi, Pakistan.",
    images: ["/og-image.jpg"],
  },
};

function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function ServicesPage() {
  await connectDB();

  const services = await Service.find(
    {},
    {
      slug: 1,
      title: 1,
      image: 1,
      shortDesc: 1,
      icon: 1,
    }
  )
    .sort({ title: 1 })
    .lean();

  const data = services.map((service) => ({
    _id: service._id.toString(),
    slug: service.slug,
    title: service.title,
    image:
      typeof service.image === "string"
        ? service.image
        : service.image?.url || "",
    imageAlt:
      typeof service.image === "object"
        ? service.image?.alt || service.title
        : service.title,
    shortDesc: service.shortDesc || "",
    icon: service.icon || "",
  }));

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Swimming Pool Services in Karachi",
    description:
      "Swimming pool construction, maintenance, repair, filtration and equipment services provided by Pool Captain in Karachi, Pakistan.",
    url: PAGE_URL,
    numberOfItems: data.length,
    itemListElement: data.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.shortDesc || service.title,
        url: `${PAGE_URL}/${encodeURIComponent(service.slug)}`,
        areaServed: {
          "@type": "City",
          name: "Karachi",
          containedInPlace: {
            "@type": "Country",
            name: "Pakistan",
          },
        },
        provider: {
          "@type": "Organization",
          name: "Pool Captain",
          url: SITE_URL,
        },
      },
    })),
  };

  const breadcrumbStructuredData = {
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
        name: "Swimming Pool Services",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(serviceStructuredData),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbStructuredData),
        }}
      />

      <main>
        <ServicesClient services={data} />

        {/* MONGODB SERVICES */}
        <section
          className={styles.servicesListingSection}
          aria-labelledby="services-listing-heading"
        >
          <h2
            id="services-listing-heading"
            className={styles.servicesListingTitle}
          >
            Our Swimming Pool Services
          </h2>

          <p className={styles.servicesListingDescription}>
            Explore our swimming pool services in Karachi, including
            construction, maintenance, repair, filtration, water treatment
            and swimming pool equipment solutions.
          </p>

          <div className={styles.servicesGrid}>
            {data.map((service) => (
              <CategoryCardServices
                key={service._id}
                category={service}
              />
            ))}
          </div>
        </section>

        <BeforeAfterGallery />

        <FAQComponent faqs={poolservicesfaqs} />

        <CustomPoolSolutions />
      </main>
    </>
  );
}