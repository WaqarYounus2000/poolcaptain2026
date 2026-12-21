// app/about/page.jsx

import AboutUsClient from "./AboutUsClient";

const siteUrl = "https://poolcaptain.pk";

const pageTitle =
  "About Pool Captain | Swimming Pool Company in Karachi";

const pageDescription =
  "Get to know Pool Captain, a Karachi swimming pool company specializing in pool construction, renovation, maintenance, filtration systems, equipment supply and jacuzzi installation.";

const pageUrl = `${siteUrl}/about`;

const pageImage = `${siteUrl}/og-image.jpg`;

// ==========================================
// ABOUT PAGE STRUCTURED DATA
// ==========================================

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${pageUrl}#webpage`,
  name: pageTitle,
  description: pageDescription,
  url: pageUrl,
  inLanguage: "en-PK",
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: pageImage,
    width: 1200,
    height: 630,
  },
};

// ==========================================
// BREADCRUMB STRUCTURED DATA
// ==========================================

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Pool Captain",
      item: pageUrl,
    },
  ],
};

// ==========================================
// SEO METADATA
// ==========================================

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: pageTitle,

  description: pageDescription,

  applicationName: "Pool Captain",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    type: "website",

    locale: "en_PK",

    url: pageUrl,

    siteName: "Pool Captain",

    title: pageTitle,

    description: pageDescription,

    images: [
      {
        url: pageImage,
        width: 1200,
        height: 630,
        alt: "Pool Captain - Swimming Pool Construction and Maintenance in Karachi, Pakistan",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: pageTitle,

    description: pageDescription,

    images: [
      {
        url: pageImage,
        alt: "Pool Captain Swimming Pool Company in Karachi",
      },
    ],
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
};

// ==========================================
// ABOUT PAGE
// ==========================================

export default function AboutPage() {
  const structuredData = [
    aboutPageSchema,
    breadcrumbSchema,
  ];

  return (
    <>
      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* ABOUT PAGE CONTENT */}
      <AboutUsClient />
    </>
  );
}