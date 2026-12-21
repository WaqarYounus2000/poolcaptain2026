import Image from "next/image";
import Link from "next/link";

import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronRight,
  FaTools,
  FaTruck,
  FaAward,
  FaWater,
} from "react-icons/fa";

import InstagramGallery from "@/components/InstagramGallery";
import FAQComponent from "@/components/FAQComponent";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";



import "./page.css";

export const dynamic = "force-dynamic";


/* =========================================
   SEO METADATA
========================================= */

export async function generateMetadata({ params }) {
  const { category, slug } = await params;

  await connectDB();

  const product = await Product.findOne({ slug }).lean();

  if (!product) {
    return {
      title: "Product Not Found | Pool Captain",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
  console.log(product.faqs)

  const productTitle = product.seoTitle?.trim() || product.title;

  return {
    metadataBase: new URL("https://poolcaptain.pk"),

    title: `${productTitle} | Pool Captain`,

    description:
      product.seoDesc?.trim() ||
      product.shortDesc ||
      `Explore ${product.title} at Pool Captain. Swimming pool products and equipment in Karachi, Pakistan.`,

    keywords: Array.isArray(product.keywords)
      ? product.keywords.join(", ")
      : "",

    alternates: {
      canonical: `/pool-products/${category}/${slug}`,
    },

    openGraph: {
      title: `${productTitle} | Pool Captain`,
      description:
        product.seoDesc?.trim() || product.shortDesc || "",
      url: `https://poolcaptain.pk/pool-products/${category}/${slug}`,
      siteName: "Pool Captain",
      images: product.image
        ? [
          {
            url: product.image,
            alt: product.title,
          },
        ]
        : [],
      type: "website",
    },
  };
}


/* =========================================
   REUSABLE CONTENT SECTION
========================================= */

function InformationSection({
  title,
  items,
  variant = "",
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className={`infoSection ${variant}`}>
      <div className="infoSectionHeader">
        <span className="infoSectionLine" />

        <h2>{title}</h2>

        <span className="infoSectionCount">
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <div className="infoGrid">
        {items.map((item, index) => (
          <div
            key={`${title}-${index}`}
            className="infoItem"
          >
            <span className="infoItemIcon">
              <FaCheckCircle aria-hidden="true" />
            </span>

            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}


/* =========================================
   TECHNICAL SPECIFICATION SECTION
========================================= */

const technicalSections = [
  {
    key: "materialConstruction",
    number: "01",
    title: "Material Construction",
  },
  {
    key: "designFeatures",
    number: "02",
    title: "Design Features",
  },
  {
    key: "performance",
    number: "03",
    title: "Performance",
  },
  {
    key: "application",
    number: "04",
    title: "Application",
  },
  {
    key: "durability",
    number: "05",
    title: "Durability",
  },
];


/* =========================================
   PRODUCT DETAIL PAGE
========================================= */

export default async function ProductDetail({ params }) {
  const { category, slug } = await params;

  await connectDB();

  // MongoDB remains the main product data source.
  const product = await Product.findOne({ slug }).lean();

  if (!product) {
    return (
      <main className="notFound">
        <span className="notFoundEyebrow">
          POOL CAPTAIN · PRODUCT COLLECTION
        </span>

        <h1>Product Not Found</h1>

        <p>
          The product you are looking for may no longer be available.
          Explore our other swimming pool products.
        </p>

        <Link href="/pool-products" className="notFoundButton">
          Browse Products
          <FaArrowRight />
        </Link>
      </main>
    );
  }

  const productTitle = product.title || "Swimming Pool Product";

  const heroTitle = product.heroTitle || productTitle;

  const heroDescription =
    product.heroDesc || product.shortDesc || "";

  const technicalSpec = product.technicalSpec || {};

  const availableTechnicalSections = technicalSections.filter(
    (section) => {
      const data = technicalSpec[section.key];

      return (
        data &&
        (data.description ||
          (Array.isArray(data.points) && data.points.length > 0))
      );
    }
  );

  return (
    <main className="productPage">

      {/* =====================================
          BREADCRUMB
      ===================================== */}

      <nav className="productBreadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>

        <FaChevronRight aria-hidden="true" />

        <Link href="/pool-products">Pool Products</Link>

        <FaChevronRight aria-hidden="true" />

        <Link href={`/pool-products/${category}`}>
          {(category || "Products").replace(/-/g, " ")}
        </Link>

        <FaChevronRight aria-hidden="true" />

        <span aria-current="page">{productTitle}</span>
      </nav>


      {/* =====================================
          PREMIUM PRODUCT HERO
      ===================================== */}

      <section className="productHero">

        <div className="productHeroBackground">
          {product.image && (
            <Image
              src={product.image}
              alt={`${productTitle} by Pool Captain`}
              fill
              priority
              sizes="100vw"
              unoptimized
              className="productHeroImage"
            />
          )}

          <div className="productHeroOverlay" />
        </div>

        <div className="productHeroContent">

          <div className="productHeroEyebrow">
            <span className="heroEyebrowLine" />

            <span>POOL CAPTAIN</span>

            <span className="heroEyebrowDot">·</span>

            <span>PRODUCT COLLECTION</span>
          </div>

          <div className="productHeroBadge">
            <FaWater aria-hidden="true" />
            <span>{product.category || category}</span>
          </div>

          <h1>{heroTitle}</h1>

          <div className="productHeroDivider">
            <span />
            <span />
            <span />
          </div>

          {heroDescription && (
            <p>{heroDescription}</p>
          )}

          <div className="productHeroActions">

            <Link href="/contact" className="heroPrimaryButton">
              <span>Request a Quote</span>
              <FaArrowRight aria-hidden="true" />
            </Link>

            <Link href="#product-details" className="heroSecondaryButton">
              Explore Details
            </Link>

          </div>

          <div className="productHeroBottom">
            <span>SWIMMING POOL EQUIPMENT</span>
            <span className="productHeroBottomLine" />
            <span>KARACHI, PAKISTAN</span>
          </div>

        </div>

        <div className="productHeroSideText">
          POOL CAPTAIN
        </div>

      </section>


      {/* =====================================
          PRODUCT HIGHLIGHTS
      ===================================== */}

      <section className="productHighlights">

        <div className="highlightItem">
          <div className="highlightIcon">
            <FaAward aria-hidden="true" />
          </div>

          <div>
            <h3>Premium Quality</h3>
            <p>Quality-focused product selection</p>
          </div>
        </div>

        <div className="highlightItem">
          <div className="highlightIcon">
            <FaTruck aria-hidden="true" />
          </div>

          <div>
            <h3>Product Supply</h3>
            <p>Availability across Karachi</p>
          </div>
        </div>

        <div className="highlightItem">
          <div className="highlightIcon">
            <FaTools aria-hidden="true" />
          </div>

          <div>
            <h3>Expert Assistance</h3>
            <p>Installation support available</p>
          </div>
        </div>

      </section>


      {/* =====================================
          PRODUCT DETAILS
      ===================================== */}

      <section
        id="product-details"
        className="productContent"
      >

        {/* SECTION INTRODUCTION */}

        <div className="contentHeading">

          <div className="contentHeadingLabel">
            <span>01</span>
            PRODUCT INFORMATION
          </div>

          <h2>
            Product Details
            <span>.</span>
          </h2>

          <p>
            Discover the features, technical details and applications
            of {productTitle}.
          </p>

        </div>


        {/* =====================================
            TECHNICAL SPECIFICATIONS
        ===================================== */}

        {availableTechnicalSections.length > 0 && (
          <section className="technicalSection">

            <div className="technicalHeading">

              <div>
                <span className="sectionEyebrow">
                  PRODUCT ENGINEERING
                </span>

                <h2>
                  Technical <span>Specifications</span>
                </h2>

                <p>
                  Product construction, design, performance and
                  application information.
                </p>
              </div>

              <div className="technicalHeadingNumber">
                TECHNICAL
                <strong>01</strong>
              </div>

            </div>


            <div className="technicalGrid">

              {availableTechnicalSections.map((section) => {
                const data = technicalSpec[section.key];

                const points = Array.isArray(data.points)
                  ? data.points.filter(
                    (point) => typeof point === "string"
                  )
                  : [];

                return (
                  <article
                    key={section.key}
                    className="technicalCard"
                  >

                    <div className="technicalCardTop">

                      <span className="technicalNumber">
                        {section.number}
                      </span>

                      <span className="technicalCardLine" />

                    </div>

                    <h3>{section.title}</h3>

                    {data.description && (
                      <p className="technicalDescription">
                        {data.description}
                      </p>
                    )}

                    {points.length > 0 && (
                      <ul className="technicalList">
                        {points.map((item, index) => (
                          <li key={`${section.key}-${index}`}>
                            <FaCheckCircle aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                  </article>
                );
              })}

            </div>

          </section>
        )}


        {/* =====================================
            FEATURES
        ===================================== */}

        <InformationSection
          title="Key Features"
          items={product.features}
          variant="featuresSection"
        />


        {/* =====================================
            SPECIFICATIONS
        ===================================== */}

        <InformationSection
          title="Specifications"
          items={product.specifications}
          variant="specificationsSection"
        />


        {/* =====================================
            BENEFITS
        ===================================== */}

        <InformationSection
          title="Product Benefits"
          items={product.benefits}
          variant="benefitsSection"
        />


        {/* =====================================
            PRODUCT GALLERY
        ===================================== */}

        {Array.isArray(product.gallery) &&
          product.gallery.length > 0 && (
            <section className="productGallerySection">

              <div className="galleryHeading">

                <div>
                  <span className="sectionEyebrow">
                    VISUAL COLLECTION
                  </span>

                  <h2>
                    Product <span>Gallery</span>
                  </h2>

                  <p>
                    Explore product images and additional visual details.
                  </p>
                </div>

                <span className="galleryHeadingNumber">
                  GALLERY · 01
                </span>

              </div>

              <div className="productGallery">
                <InstagramGallery images={product.gallery} />
              </div>

            </section>
          )}


        {/* =====================================
            CONTACT CTA
        ===================================== */}

        <section className="productCTA">

          <div className="ctaPattern" />

          <div className="ctaContent">

            <span className="ctaEyebrow">
              POOL CAPTAIN · KARACHI
            </span>

            <h2>
              Looking for Pricing or
              <span> Installation?</span>
            </h2>

            <p>
              Contact Pool Captain for product information, pricing
              and assistance with your swimming pool requirements.
            </p>

            <Link href="/contact" className="ctaButton">
              <span>Contact Our Team</span>
              <FaArrowRight aria-hidden="true" />
            </Link>

          </div>

          <div className="ctaBrand">
            <span>PC</span>
            <div />
            <small>POOL CAPTAIN</small>
          </div>

        </section>

      </section>


      {/* =====================================
          FAQ
      ===================================== */}

      {product?.faqs?.length > 0 && (
        <FAQComponent faqs={product.faqs} />
      )}

    </main>
  );
}