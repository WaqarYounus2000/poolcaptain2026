"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaChevronRight,
  FaCheck,
  FaBoxOpen,
} from "react-icons/fa";

import styles from "./CategoryClient.module.css";

export default function CategoryClient({
  products = [],
  category,
  seo = {},
}) {
  const title = (category || "products").replace(/-/g, " ").trim();

  const formattedTitle = title.replace(/\b\w/g, (char) =>
    char.toUpperCase()
  );

  const heading =
    seo?.title?.trim() || `${formattedTitle} in Karachi`;

  const description =
    seo?.description?.trim() ||
    `Explore ${formattedTitle} at Pool Captain. Browse swimming pool products and equipment available in Karachi, Pakistan.`;

  const validProducts = Array.isArray(products) ? products : [];

  return (
    <main className={styles.wrapper}>

      {/* BREADCRUMB */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <FaChevronRight aria-hidden="true" />
        <Link href="/pool-products">Pool Products</Link>
        <FaChevronRight aria-hidden="true" />
        <span aria-current="page">{formattedTitle}</span>
      </nav>


      {/* PREMIUM CATEGORY HERO */}
      <header className={styles.hero}>
        <div className={styles.heroPattern} />

        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>
            <span className={styles.eyebrowLine} />
            <span>POOL CAPTAIN</span>
            <span className={styles.eyebrowDot}>·</span>
            <span>PRODUCT COLLECTION</span>
          </div>

          <h1 className={styles.heroTitle}>
            {formattedTitle}
            <span className={styles.heroTitleAccent}>.</span>
          </h1>

          <div className={styles.heroDivider}>
            <span />
            <span />
            <span />
          </div>

          <p className={styles.heroDescription}>
            Explore our collection of {title} for residential and
            commercial swimming pool applications.
          </p>

          <div className={styles.heroBottom}>
            <span className={styles.heroLocation}>
              KARACHI, PAKISTAN
            </span>

            <span className={styles.heroBottomLine} />

            <span className={styles.heroCollection}>
              {validProducts.length.toString().padStart(2, "0")}{" "}
              {validProducts.length === 1 ? "PRODUCT" : "PRODUCTS"}
            </span>
          </div>
        </div>

        <div className={styles.heroSideText}>
          SWIMMING POOL EQUIPMENT
        </div>
      </header>


      {/* SEO / CATEGORY INTRODUCTION */}
      <section
        className={styles.introSection}
        aria-labelledby="category-description-title"
      >
        <div className={styles.introTop}>
          <div className={styles.introLabel}>
            <span className={styles.introLabelNumber}>01</span>
            <span>THE COLLECTION</span>
          </div>

          <span className={styles.introTopLine} />
        </div>

        <div className={styles.introGrid}>
          <div className={styles.introHeading}>
            <span className={styles.introSmallTitle}>
              DISCOVER POOL CAPTAIN
            </span>

            <h2 id="category-description-title">
              {heading}
            </h2>

            <div className={styles.introAccentLine} />
          </div>

          <div className={styles.introText}>
            <p>{description}</p>

            <div className={styles.introFooter}>
              <span className={styles.introFooterIcon}>
                <FaCheck aria-hidden="true" />
              </span>

              <span>
                Residential & Commercial Pool Solutions
              </span>
            </div>
          </div>
        </div>

        <div className={styles.introFeatures}>
          <div className={styles.introFeature}>
            <span className={styles.featureNumber}>01</span>
            <div>
              <strong>Pool Equipment</strong>
              <span>Products & accessories</span>
            </div>
          </div>

          <div className={styles.introFeature}>
            <span className={styles.featureNumber}>02</span>
            <div>
              <strong>Multiple Applications</strong>
              <span>Residential & commercial</span>
            </div>
          </div>

          <div className={styles.introFeature}>
            <span className={styles.featureNumber}>03</span>
            <div>
              <strong>Local Supply</strong>
              <span>Karachi, Pakistan</span>
            </div>
          </div>
        </div>
      </section>


      {/* PRODUCT COLLECTION */}
      <section
        className={styles.productsSection}
        aria-labelledby="products-heading"
      >
        <div className={styles.productsHeader}>
          <div className={styles.productsHeading}>
            <span className={styles.sectionEyebrow}>
              <span />
              OUR PRODUCT RANGE
            </span>

            <h2 id="products-heading">
              Explore <span>{formattedTitle}</span>
            </h2>

            <p>
              Discover products, compare features and explore
              specifications from our collection.
            </p>
          </div>

          <Link
            href="/pool-products"
            className={styles.allProductsLink}
          >
            <span>VIEW ALL PRODUCTS</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
        </div>


        {/* PRODUCT COUNT */}
        {validProducts.length > 0 && (
          <div className={styles.collectionMeta}>
            <div className={styles.collectionMetaLeft}>
              <span className={styles.collectionDot} />
              <span>AVAILABLE COLLECTION</span>
            </div>

            <span className={styles.collectionCount}>
              {validProducts.length}{" "}
              {validProducts.length === 1 ? "ITEM" : "ITEMS"}
            </span>
          </div>
        )}


        {/* EMPTY STATE */}
        {validProducts.length === 0 ? (
          <div className={styles.emptyBox}>
            <div className={styles.emptyIcon}>
              <FaBoxOpen aria-hidden="true" />
            </div>

            <span className={styles.emptyEyebrow}>
              COLLECTION UPDATE
            </span>

            <h3>No Products Available</h3>

            <p>
              There are currently no products listed in this category.
              Please explore our other swimming pool products.
            </p>

            <Link
              href="/pool-products"
              className={styles.emptyButton}
            >
              Browse All Products
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        ) : (

          /* PRODUCT GRID */
          <div className={styles.grid}>
            {validProducts.map((item, index) => {
              const features = Array.isArray(item.features)
                ? item.features.filter(
                    (feature) => typeof feature === "string"
                  )
                : [];

              const productTitle =
                item.title || "Swimming Pool Product";

              const productDescription = item.shortDesc || "";

              const productHref =
                `/pool-products/${category}/${item.slug}`;

              return (
                <article
                  key={item._id || item.slug || index}
                  className={styles.card}
                >
                  {/* PRODUCT IMAGE */}
                  <Link
                    href={productHref}
                    className={styles.imageLink}
                    aria-label={`View ${productTitle}`}
                  >
                    <div className={styles.imageWrapper}>
                      <span className={styles.imageIndex}>
                        {(index + 1).toString().padStart(2, "0")}
                      </span>

                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={`${productTitle} - Swimming pool equipment by Pool Captain`}
                          fill
                          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1400px) 33vw, 25vw"
                          priority={index < 2}
                          className={styles.image}
                          unoptimized
                        />
                      ) : (
                        <div className={styles.imagePlaceholder}>
                          <FaBoxOpen aria-hidden="true" />
                          <span>PRODUCT IMAGE</span>
                        </div>
                      )}

                      <div className={styles.imageOverlay} />

                      <span className={styles.imageView}>
                        VIEW PRODUCT
                        <FaArrowRight aria-hidden="true" />
                      </span>
                    </div>
                  </Link>


                  {/* PRODUCT CONTENT */}
                  <div className={styles.cardContent}>
                    <div className={styles.cardTopLine}>
                      <span className={styles.productLabel}>
                        POOL CAPTAIN
                      </span>

                      <span className={styles.productCategory}>
                        COLLECTION
                      </span>
                    </div>

                    <h3 className={styles.productTitle}>
                      {productTitle}
                    </h3>

                    {productDescription && (
                      <p className={styles.productDescription}>
                        {productDescription}
                      </p>
                    )}

                    {/* FEATURES */}
                    {features.length > 0 && (
                      <div
                        className={styles.tags}
                        aria-label="Product features"
                      >
                        {features.slice(0, 3).map((feature, i) => (
                          <span
                            key={`${feature}-${i}`}
                            className={styles.tag}
                          >
                            <FaCheck aria-hidden="true" />
                            {feature}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* PRODUCT LINK */}
                    <Link
                      href={productHref}
                      className={styles.cardButton}
                      aria-label={`View details of ${productTitle}`}
                    >
                      <span>Explore Product</span>

                      <span className={styles.cardButtonIcon}>
                        <FaArrowRight aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>


      {/* LOCAL BUSINESS / SEO SECTION */}
      <section className={styles.localSection}>
        <div className={styles.localPattern} />

        <div className={styles.localInner}>
          <div className={styles.localLeft}>
            <span className={styles.localEyebrow}>
              <span />
              POOL CAPTAIN · KARACHI
            </span>

            <h2>
              Swimming Pool Equipment
              <span> & Supplies in Karachi</span>
            </h2>

            <p>
              Pool Captain provides swimming pool equipment and
              related solutions for residential and commercial
              swimming pools. Our product range supports pool
              construction, filtration, water circulation, cleaning
              and maintenance requirements across Karachi.
            </p>

            <Link
              href="/pool-products"
              className={styles.localButton}
            >
              <span>Explore Our Products</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.localRight}>
            <div className={styles.localMark}>
              <span>PC</span>
              <div />
            </div>

            <span className={styles.localRightText}>
              POOL CAPTAIN
            </span>

            <span className={styles.localRightSubtext}>
              SWIMMING POOL SOLUTIONS
            </span>
          </div>
        </div>

        <div className={styles.localBottom}>
          <span>KARACHI, PAKISTAN</span>
          <span>RESIDENTIAL & COMMERCIAL</span>
        </div>
      </section>

    </main>
  );
}