
import "bootstrap/dist/css/bootstrap.min.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// ==========================================
// POOL CAPTAIN WEBSITE CONFIGURATION
// ==========================================

const SITE_URL = "https://poolcaptain.pk";

const BUSINESS_NAME = "Pool Captain";

const BUSINESS_PHONE = "+923002538642";

// ==========================================
// WEBSITE SEO METADATA
// ==========================================

export const metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: BUSINESS_NAME,

  title: {
    default:
      "Pool Captain | Swimming Pool Construction & Maintenance in Karachi",

    template: "%s | Pool Captain Karachi",
  },

  description:
    "Pool Captain provides professional swimming pool construction, maintenance, cleaning, repair, waterproofing and equipment supply services in Karachi, Pakistan. Over 30 years of industry experience.",

  keywords: [
    "swimming pool construction Karachi",
    "swimming pool contractors Karachi",
    "swimming pool builders Karachi",
    "swimming pool maintenance Karachi",
    "swimming pool company Karachi",
    "pool construction company Karachi",

    "swimming pool cleaning Karachi",
    "swimming pool repair Karachi",
    "pool vacuuming services Karachi",
    "pool water treatment Karachi",
    "pool chemical balancing Karachi",
    "pool waterproofing Karachi",
    "pool leakage repair Karachi",

    "swimming pool equipment Karachi",
    "swimming pool pumps Karachi",
    "swimming pool filters Karachi",
    "sand filter installation Karachi",
    "pool pump repair Karachi",
    "pool cleaning accessories Karachi",
    "swimming pool heat pumps Karachi",

    "jacuzzi construction Karachi",
    "sauna construction Karachi",
    "steam room construction Karachi",
    "cold plunge pool Karachi",
    "hot and cold plunge pool Karachi",
    "swimming pool filtration systems Karachi",
    "pool plumbing Karachi",

    "swimming pool services DHA Karachi",
    "swimming pool construction Clifton",
    "swimming pool maintenance DHA",
  ],

  authors: [
    {
      name: "Pool Captain",
      url: SITE_URL,
    },
  ],

  creator: BUSINESS_NAME,
  publisher: BUSINESS_NAME,

  category: "Swimming Pool Construction and Maintenance",

  alternates: {
    languages: {
      "en-PK": SITE_URL,
    },
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: BUSINESS_NAME,

    title:
      "Pool Captain | Swimming Pool Construction & Maintenance Karachi",

    description:
      "Professional swimming pool construction, maintenance, repair, cleaning and equipment supply in Karachi. Serving residential and commercial swimming pool projects.",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Pool Captain | Swimming Pool Services Karachi",

    description:
      "Swimming pool construction, maintenance, repair and equipment supply in Karachi, Pakistan.",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

// ==========================================
// LOCAL BUSINESS STRUCTURED DATA
// ==========================================

const localBusinessSchema = {
  "@context": "https://schema.org",

  "@type": "HomeAndConstructionBusiness",

  "@id": `${SITE_URL}/#business`,

  name: BUSINESS_NAME,

  alternateName: "Pool Captain Karachi",

  url: SITE_URL,

  telephone: BUSINESS_PHONE,

  description:
    "Pool Captain is a swimming pool construction, maintenance and equipment supply company in Karachi, Pakistan. Services include swimming pool construction, cleaning, vacuuming, filtration systems, water treatment, repairs, waterproofing, pool heating, jacuzzi, sauna and steam room construction.",

  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },

  areaServed: [
    {
      "@type": "City",
      name: "Karachi",
    },
    {
      "@type": "AdministrativeArea",
      name: "DHA Karachi",
    },
    {
      "@type": "Place",
      name: "Clifton Karachi",
    },
  ],

  knowsAbout: [
    "Swimming Pool Construction",
    "Swimming Pool Maintenance",
    "Swimming Pool Cleaning",
    "Swimming Pool Vacuuming",
    "Swimming Pool Repair",
    "Swimming Pool Waterproofing",
    "Swimming Pool Filtration Systems",
    "Swimming Pool Pumps and Filters",
    "Swimming Pool Water Treatment",
    "Swimming Pool Chemical Balancing",
    "Swimming Pool Heating Systems",
    "Jacuzzi and Spa Construction",
    "Sauna and Steam Room Construction",
    "Cold Plunge Pools",
    "Pool Plumbing and Piping",
  ],

  // ==========================================
  // BUSINESS OFFER CATALOGUE
  // ==========================================

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Swimming Pool Services and Equipment",

    itemListElement: [
      // --------------------------------------
      // SWIMMING POOL SERVICES
      // --------------------------------------

      {
        "@type": "OfferCatalog",

        name: "Swimming Pool Construction and Maintenance",

        itemListElement: [
          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Swimming Pool Construction in Karachi",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Swimming Pool Maintenance and Cleaning",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Swimming Pool Repair and Waterproofing",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Swimming Pool Filtration and Plumbing",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Swimming Pool Water Treatment",
            },
          },
        ],
      },

      // --------------------------------------
      // SWIMMING POOL EQUIPMENT
      // --------------------------------------

      {
        "@type": "OfferCatalog",

        name: "Swimming Pool Equipment Supply",

        itemListElement: [
          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Thing",
              name: "Swimming Pool Pumps and Motors",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Thing",
              name: "Swimming Pool Sand Filters",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Thing",
              name: "Swimming Pool Heating Systems",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Thing",
              name: "Swimming Pool Cleaning Accessories",
            },
          },
        ],
      },

      // --------------------------------------
      // SPECIALIZED POOL CONSTRUCTION
      // --------------------------------------

      {
        "@type": "OfferCatalog",

        name: "Specialized Pool and Wellness Construction",

        itemListElement: [
          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Jacuzzi and Spa Construction",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Sauna and Steam Room Construction",
            },
          },

          {
            "@type": "Offer",

            itemOffered: {
              "@type": "Service",
              name: "Hot and Cold Plunge Pools",
            },
          },
        ],
      },
    ],
  },

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================

  contactPoint: {
    "@type": "ContactPoint",

    telephone: BUSINESS_PHONE,

    contactType: "customer service",

    areaServed: "PK",

    availableLanguage: ["English", "Urdu"],
  },
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({ children }) {
  return (
    <html lang="en-PK">
      <body>
        <Navbar />

        <ScrollToTop />

        <main>{children}</main>

        <WhatsAppButton />

        <Footer />

        {/* LOCAL BUSINESS JSON-LD */}
        <script
          id="pool-captain-local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {/* VERCEL ANALYTICS */}
        <Analytics />

        {/* VERCEL SPEED INSIGHTS */}
        <SpeedInsights />
      </body>
    </html>
  );
}
