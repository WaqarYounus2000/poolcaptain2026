import Image from "next/image";
import Link from "next/link";

import connectDB from "@/lib/mongodb";
import ReadMore from "@/components/ReadMore";
import { FaChevronRight, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import * as Icons from "react-icons/fa";

import Service from "@/models/Service";
import FAQComponent from "@/components/FAQComponent";

import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const SITE_URL = "https://poolcaptain.pk";


// ==========================================
// HELPERS
// ==========================================

function getKeywords(keywords) {
  if (Array.isArray(keywords)) {
    return keywords.filter(
      (keyword) => typeof keyword === "string" && keyword.trim()
    );
  }

  if (typeof keywords === "string") {
    return keywords
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean);
  }

  return [];
}


function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}


function getAbsoluteUrl(path) {
  if (!path) return SITE_URL;

  try {
    return new URL(path, SITE_URL).toString();
  } catch {
    return SITE_URL;
  }
}


// ==========================================
// DYNAMIC SEO METADATA
// ==========================================

export async function generateMetadata({ params }) {
  const { slug } = await params;

  await connectDB();

  const service = await Service.findOne({ slug }).lean();

  if (!service) {
    return {
      title: "Service Not Found | Pool Captain",
      description:
        "Explore swimming pool construction, maintenance, repair and equipment services by Pool Captain in Karachi.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const title =
    service.seoTitle ||
    `${service.title} in Karachi | Pool Captain`;

  const description =
    service.seoDescription ||
    service.heroSubtitle ||
    service.shortDesc ||
    `${service.title} services in Karachi by Pool Captain. Contact us for swimming pool solutions and project guidance.`;

  const keywords = getKeywords(service.seoKeywords);

  const canonical = `/pool-services/${slug}`;

  const image =
    typeof service.image === "string"
      ? service.image
      : service.image?.url || null;

  return {
    metadataBase: new URL(SITE_URL),

    title,
    description,

    ...(keywords.length > 0 && { keywords }),

    alternates: {
      canonical,
    },

    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonical}`,
      siteName: "Pool Captain",
      type: "website",

      ...(image && {
        images: [
          {
            url: image,
            alt: service.title,
          },
        ],
      }),
    },

    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,

      ...(image && {
        images: [image],
      }),
    },
  };
}


// ==========================================
// SERVICE DETAIL PAGE
// ==========================================

export default async function ServiceDetail({ params }) {
  const { slug } = await params;

  await connectDB();

  const service = await Service.findOne({ slug }).lean();

  if (!service) {
    return (
      <section className={styles.notFound}>
        <h1>Service Not Found</h1>

        <p>
          The requested service could not be found.
        </p>

        <Link href="/pool-services">
          Explore Our Services
          <FaArrowRight />
        </Link>
      </section>
    );
  }


  // ==========================================
  // DYNAMIC DATABASE DATA
  // ==========================================

  const gallery = Array.isArray(service.projectsGallery)
    ? service.projectsGallery.filter(
        (item) => item && item.image
      )
    : [];

  const features = Array.isArray(service.features)
    ? service.features
    : [];

  const points = Array.isArray(service.points)
    ? service.points
    : [];

  const highlights = Array.isArray(service.highlights)
    ? service.highlights
    : [];

  const internalLinks = Array.isArray(service.internalLinks)
    ? service.internalLinks.filter(
        (item) => item && item.title && item.link
      )
    : [];

  const serviceAreas = Array.isArray(service.serviceAreas)
    ? service.serviceAreas
    : [];

  const faqs = Array.isArray(service.faqs)
    ? service.faqs
    : [];

  const seoKeywords = getKeywords(service.seoKeywords);

  const heroImage =
    typeof service.image === "string"
      ? service.image
      : service.image?.url || null;

  const heroImageAlt =
    typeof service.image === "object"
      ? service.image?.alt || service.title
      : service.title;

  const pageUrl = `${SITE_URL}/pool-services/${slug}`;


  // ==========================================
  // DYNAMIC STRUCTURED DATA
  // ==========================================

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
        name: "Swimming Pool Services",
        item: `${SITE_URL}/pool-services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: pageUrl,
      },
    ],
  };


  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",

    name: service.title,

    ...(service.seoDescription && {
      description: service.seoDescription,
    }),

    url: pageUrl,

    provider: {
      "@type": "Organization",
      name: "Pool Captain",
      url: SITE_URL,
    },

    ...(serviceAreas.length > 0 && {
      areaServed: serviceAreas.map((area) => ({
        "@type": "Place",
        name: area,
      })),
    }),
  };


  // ==========================================
  // PAGE CONTENT
  // ==========================================

  return (
    <section className={styles.serviceDetailPage}>

      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(serviceSchema),
        }}
      />


      {/* ======================================
          HERO
      ====================================== */}

      <div className={styles.serviceHero}>

        {heroImage && (
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            priority
            sizes="100vw"
            unoptimized
            className={styles.serviceHeroImag}
          />
        )}

        <div className={styles.serviceHeroOverlay} />

        <div className={styles.serviceHeroContentWrapper}>

          <div className={styles.serviceHeroContent}>

            {service.badge && (
              <span className={styles.serviceBadge}>
                {service.badge}
              </span>
            )}

            <h1>
              {service.title}
            </h1>

            {service.heroSubtitle && (
              <p>
                {service.heroSubtitle}
              </p>
            )}

            <Link
              href="/contact"
              className={styles.serviceHeroBtn}
            >
              {service.ctaButton || "Contact Us"}

              <FaArrowRight aria-hidden="true" />
            </Link>

          </div>

        </div>
      </div>


      {/* ======================================
          BREADCRUMBS
      ====================================== */}

      <div className={styles.serviceBreadcrumbWrapper}>

        <nav
          className={styles.serviceBreadcrumb}
          aria-label="Breadcrumb"
        >

          <Link
            href="/"
            className={styles.breadcrumbItem}
          >
            Home
          </Link>

          <FaChevronRight
            className={styles.breadcrumbDivider}
            aria-hidden="true"
          />

          <Link
            href="/pool-services"
            className={styles.breadcrumbItem}
          >
            Services
          </Link>

          <FaChevronRight
            className={styles.breadcrumbDivider}
            aria-hidden="true"
          />

          <span
            className={`${styles.breadcrumbItem} ${styles.activeBreadcrumb}`}
            aria-current="page"
          >
            {service.title}
          </span>

        </nav>

      </div>


      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <div className={styles.serviceMainContent}>


        {/* ======================================
            INTRODUCTION AND FEATURES
        ====================================== */}

        <div className={styles.serviceTopGrid}>

          <div className={styles.serviceIntroduction}>

            {service.heroTitle && (
              <h2 className={styles.serviceMainHeading}>
                {service.heroTitle}
              </h2>
            )}

            {service.shortDesc && (
              <span className={styles.serviceMiniTitle}>
                {service.shortDesc}
              </span>
            )}

            <div className={styles.serviceContentText}>

              {service.content && (
                <ReadMore
                  text={service.content}
                  maxLength={350}
                />
              )}

              {service.extraContent && (
                <ReadMore
                  text={service.extraContent}
                  maxLength={250}
                />
              )}

            </div>

          </div>


          {/* FEATURES */}

          {features.length > 0 && (
            <div className={styles.serviceFeatureCard}>

              <h3>Key Features</h3>

              <div className={styles.serviceFeatureList}>

                {features.map((feature, index) => (
                  <div
                    key={index}
                    className={styles.serviceFeatureItem}
                  >
                    <FaCheckCircle
                      className={styles.featureIcon}
                      aria-hidden="true"
                    />

                    <span>{feature}</span>
                  </div>
                ))}

              </div>

            </div>
          )}

        </div>


        {/* ======================================
            FIRST PROJECT SHOWCASE
        ====================================== */}

        {gallery[0] && (
          <div className={styles.projectGrid}>

            <div className={styles.projectImage}>

              <Image
                src={gallery[0].image}
                alt={
                  gallery[0].alt ||
                  `${service.title} project by Pool Captain`
                }
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />

            </div>

            <div className={styles.projectContent}>

              <h2>
                {seoKeywords[3] || service.title}
              </h2>

              {service.shortDesc && (
                <p>{service.shortDesc}</p>
              )}

              {features.length > 0 && (
                <ul>
                  {features.slice(0, 4).map((item, index) => (
                    <li key={index}>
                      <FaChevronRight aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

            </div>

          </div>
        )}


        {/* ======================================
            SECOND PROJECT SHOWCASE
        ====================================== */}

        {gallery[1] && (
          <div className={`${styles.projectGrid} ${styles.reverse}`}>

            <div className={styles.projectContent}>

              <h2>
                {seoKeywords[0] || service.title}
              </h2>

              {service.seoDescription && (
                <p>{service.seoDescription}</p>
              )}

              {points.length > 0 && (
                <ul>
                  {points.slice(4, 8).map((item, index) => (
                    <li key={index}>
                      <FaChevronRight aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

            </div>


            <div className={styles.projectImage}>

              <Image
                src={gallery[1].image}
                alt={
                  gallery[1].alt ||
                  `${service.title} project by Pool Captain`
                }
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />

            </div>

          </div>
        )}


        {/* ======================================
            HIGHLIGHTS
        ====================================== */}

        {highlights.length > 0 && (
          <div className={styles.serviceHighlights}>

            <h2>Why Choose Our Services</h2>

            <div className={styles.serviceHighlightsGrid}>

              {highlights.map((item, index) => {

                const Icon =
                  typeof item.icon === "string" &&
                  Icons[item.icon]
                    ? Icons[item.icon]
                    : FaCheckCircle;

                return (
                  <div
                    key={index}
                    className={styles.highlightCard}
                  >

                    <div className={styles.highlightIcon}>
                      <Icon aria-hidden="true" />
                    </div>

                    {item.title && (
                      <h3>{item.title}</h3>
                    )}

                    {item.text && (
                      <p>{item.text}</p>
                    )}

                  </div>
                );
              })}

            </div>
          </div>
        )}


        {/* ======================================
            SERVICE SOLUTIONS
        ====================================== */}

        {points.length > 0 && (
          <div className={styles.serviceSolutions}>

            <h2>Our Service Solutions</h2>

            <div className={styles.serviceSolutionsGrid}>

              {points.map((point, index) => (
                <div
                  key={index}
                  className={styles.solutionItem}
                >

                  <FaCheckCircle
                    className={styles.solutionIcon}
                    aria-hidden="true"
                  />

                  <p>{point}</p>

                </div>
              ))}

            </div>
          </div>
        )}


        {/* ======================================
            PROJECT GALLERY
        ====================================== */}

        {gallery.length > 0 && (
          <div className={styles.serviceGallery}>

            <h2>Project Gallery</h2>

            <p className={styles.gallerySubtitle}>
              Explore our project images and see examples of our swimming pool services.
            </p>

            <div className={styles.serviceGalleryGrid}>

              {gallery.map((item, index) => (
                <div
                  key={index}
                  className={styles.galleryCard}
                >

                  <Image
                    src={item.image}
                    alt={
                      item.alt ||
                      `${service.title} project ${index + 1}`
                    }
                    width={500}
                    height={350}
                    sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    className={styles.galleryImage}
                    unoptimized
                  />

                  {item.caption && (
                    <div className={styles.galleryOverlay}>
                      <p>{item.caption}</p>
                    </div>
                  )}

                </div>
              ))}

            </div>

          </div>
        )}


        {/* ======================================
            PROJECT BUTTON
        ====================================== */}

        {service.projectLink && (
          <div className={styles.serviceHeroButtons}>

            <Link
              href={service.projectLink}
              className={styles.serviceHeroBtn}
            >
              View Our Projects

              <FaArrowRight aria-hidden="true" />
            </Link>

          </div>
        )}


        {/* ======================================
            RELATED SERVICES
        ====================================== */}

        {internalLinks.length > 0 && (
          <div className={styles.internalLinks}>

            <h2>Related Services</h2>

            <div className={styles.internalLinksGrid}>

              {internalLinks.map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  className={styles.internalLinkCard}
                >

                  <span>{item.title}</span>

                  <FaArrowRight aria-hidden="true" />

                </Link>
              ))}

            </div>

          </div>
        )}


        {/* ======================================
            SERVICE AREAS
        ====================================== */}

        {serviceAreas.length > 0 && (
          <div className={styles.serviceAreas}>

            <h2>Service Areas</h2>

            <div className={styles.areasGrid}>

              {serviceAreas.map((area, index) => (
                <span
                  key={index}
                  className={styles.areaBadge}
                >
                  {area}
                </span>
              ))}

            </div>

          </div>
        )}


        {/* ======================================
            FAQ
        ====================================== */}

        {faqs.length > 0 && (
          <FAQComponent faqs={faqs} />
        )}


        {/* ======================================
            CALL TO ACTION
        ====================================== */}

        {(service.ctaTitle || service.ctaText) && (
          <div className={styles.serviceCTA}>

            {service.ctaTitle && (
              <h2>{service.ctaTitle}</h2>
            )}

            {service.ctaText && (
              <p>{service.ctaText}</p>
            )}

            <Link
              href="/contact"
              className={styles.serviceHeroBtn}
            >
              {service.ctaButton || "Contact Us"}

              <FaArrowRight aria-hidden="true" />
            </Link>

          </div>
        )}

      </div>

    </section>
  );
}