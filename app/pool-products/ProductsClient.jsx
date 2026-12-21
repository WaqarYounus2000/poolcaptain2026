"use client";

import { useMemo, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  FaArrowRight,
  FaSearch,
  FaTimes,
} from "react-icons/fa";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import styles from "./ProductsClient.module.css";

export default function ProductsClient({
  categories = [],
  products = [],
}) {
  const shouldReduceMotion = useReducedMotion();

  const [searchTerm, setSearchTerm] = useState("");

  const safeCategories = Array.isArray(categories)
    ? categories
    : [];

  const safeProducts = Array.isArray(products)
    ? products
    : [];

  // ======================================
  // CATEGORY SEARCH
  // ======================================

  const filteredCategories = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return safeCategories;

    return safeCategories.filter((category) => {
      const searchableContent = [
        category.name,
        category.slug,
        category.description,
        category.shortDesc,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(query);
    });
  }, [safeCategories, searchTerm]);

  // ======================================
  // CATEGORY ANCHOR
  // ======================================

  const getCategoryId = (slug) => {
    const safeSlug = String(slug || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    return `category-${safeSlug}`;
  };

  // ======================================
  // CATEGORY PRODUCT COUNT
  // ======================================

  const getProductCount = (slug) => {
    return safeProducts.filter(
      (product) => product.category === slug
    ).length;
  };

  // ======================================
  // CLEAR SEARCH
  // ======================================

  const clearSearch = () => {
    setSearchTerm("");
  };

  // ======================================
  // CATEGORY CARD
  // ======================================

  const renderCategoryCard = (category, index) => {
    const categoryName =
      category.name || "Swimming Pool Products";

    const categoryDescription =
      category.description ||
      category.shortDesc ||
      "";

    // Supports common category image field names
    const categoryImage =
      category.image ||
      category.imageUrl ||
      category.thumbnail ||
      "";

    const categoryHref =
      `/pool-products/${category.slug}`;

    const productCount = getProductCount(category.slug);

    return (
      <motion.article
        key={category._id || category.slug}
        id={getCategoryId(category.slug)}
        className={styles.categoryCard}
        initial={
          shouldReduceMotion
            ? false
            : {
              opacity: 0,
              y: 18,
            }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.1,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.35,
          delay: shouldReduceMotion
            ? 0
            : Math.min(index * 0.04, 0.2),
        }}
      >
        {/* CATEGORY IMAGE */}

        <Link
          href={categoryHref}
          className={styles.categoryImageLink}
          aria-label={`Explore ${categoryName}`}
          tabIndex={-1}
        >
          <div className={styles.categoryImageWrapper}>
            {categoryImage ? (
              <Image
                src={categoryImage}
                alt={`${categoryName} - Swimming pool equipment and accessories`}
                fill
                sizes="(max-width: 580px) 100vw, (max-width: 1100px) 50vw, 33vw"
                className={styles.categoryImage}
                priority={index < 2}
                loading={index < 2 ? "eager" : "lazy"}
                unoptimized
              />
            ) : (
              <div className={styles.categoryImagePlaceholder}>
                <span>{categoryName}</span>
              </div>
            )}

            <span className={styles.categoryImageArrow}>
              <FaArrowRight aria-hidden="true" />
            </span>
          </div>
        </Link>

        {/* CATEGORY INFORMATION */}

        <div className={styles.categoryCardContent}>
          <span className={styles.categoryCardEyebrow}>
            POOL CAPTAIN COLLECTION
          </span>

          <h3 className={styles.categoryCardTitle}>
            <Link href={categoryHref}>
              {categoryName}
            </Link>
          </h3>

          {categoryDescription && (
            <p className={styles.categoryCardDescription}>
              {categoryDescription}
            </p>
          )}

          <div className={styles.categoryCardFooter}>
            <span className={styles.categoryProductCount}>
              {productCount}{" "}
              {productCount === 1 ? "Product" : "Products"}
            </span>

            <Link
              href={categoryHref}
              className={styles.categoryExploreLink}
              aria-label={`Explore ${categoryName}`}
            >
              Explore Category
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.article>
    );
  };

    // ======================================
  // HARDCODED POOL CLEANING ACCESSORIES
  // ======================================

  const cleaningAccessories = [
    {
      name: "Swimming Pool Vacuum Head",
      description:
        "A pool vacuum head designed to remove dirt, sand, dust and settled debris from swimming pool floors. Connects to a compatible telescopic pole and vacuum hose for manual pool cleaning.",
      features: [
        "Manual pool floor cleaning",
        "Removes settled dirt and debris",
        "Connects to a vacuum hose",
      ],
      slug: "swimming-pool-vacuum-head",
    },
    {
      name: "Swimming Pool Vacuum Hose",
      description:
        "Flexible swimming pool vacuum hose for connecting a manual vacuum head to the pool filtration or suction system. Suitable for routine pool cleaning and debris removal.",
      features: [
        "Flexible vacuum connection",
        "For manual pool vacuuming",
        "Suitable for routine maintenance",
      ],
      slug: "swimming-pool-vacuum-hose",
    },
    {
      name: "Swimming Pool Telescopic Pole",
      description:
        "An adjustable telescopic pole used with compatible pool cleaning attachments, including vacuum heads, leaf nets and pool brushes. Helps reach different areas of the swimming pool.",
      features: [
        "Adjustable cleaning reach",
        "Compatible with cleaning attachments",
        "For residential and commercial pools",
      ],
      slug: "swimming-pool-telescopic-pole",
    },
    {
      name: "Swimming Pool Leaf Net",
      description:
        "A pool leaf net for collecting floating leaves, insects and other surface debris. An essential accessory for keeping swimming pool water surfaces clean between maintenance visits.",
      features: [
        "Removes floating debris",
        "Suitable for daily pool cleaning",
        "Works with compatible telescopic poles",
      ],
      slug: "swimming-pool-leaf-net",
    },
    {
      name: "Swimming Pool Nylon Brush",
      description:
        "A swimming pool cleaning brush for removing dirt, algae deposits and accumulated residue from suitable pool surfaces. Useful for routine brushing of pool walls, steps and floors.",
      features: [
        "Pool wall and floor brushing",
        "Helps remove surface deposits",
        "Compatible with telescopic poles",
      ],
      slug: "swimming-pool-nylon-brush",
    },
    {
      name: "Swimming Pool Water Test Kit",
      description:
        "A pool water testing kit for checking important water balance parameters, including pH and chlorine levels. Regular testing helps maintain appropriate swimming pool water quality.",
      features: [
        "Pool water testing",
        "Checks pH and chlorine",
        "Supports routine water maintenance",
      ],
      slug: "swimming-pool-water-test-kit",
    },
  ];

  return (

    



    <main className={styles.servicesPage}>

      <section
        className={styles.servicesHeroSection}
        aria-labelledby="products-main-heading"
      >
        <div className={styles.servicesHeroImageWrapper}>
          <Image
            src="https://poolproducts.s3.ap-southeast-2.amazonaws.com/pool-products-cover-desktop.webp"
            alt="Swimming pool equipment and accessories supplied by Pool Captain"
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
            unoptimized
          />
        </div>

        <div className={styles.servicesHeroOverlay} />

        <motion.div
          className={styles.servicesHeroContent}
          initial={
            shouldReduceMotion
              ? false
              : {
                opacity: 0,
                y: 25,
              }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
          }}
        >
          <span className={styles.heroEyebrow}>
            POOL CAPTAIN | KARACHI, PAKISTAN
          </span>

          <h1 id="products-main-heading">
            Swimming Pool Products & Accessories in Karachi
          </h1>

          <p>
            Explore swimming pool pumps, filtration systems,
            water treatment products, cleaning equipment,
            underwater lighting and heating solutions.
          </p>

          <Link
            href="#product-explorer"
            className={styles.heroButton}
          >
            Explore Our Products
            <FaArrowRight aria-hidden="true" />
          </Link>
        </motion.div>
      </section>

      <section
        id="product-explorer"
        className={styles.productExplorer}
        aria-labelledby="product-explorer-heading"
      >
        <div className={styles.explorerContainer}>

          {/* SECTION HEADING */}

          <div className={styles.explorerHeading}>
            <span className={styles.sectionEyebrow}>
              POOL CAPTAIN COLLECTION
            </span>

            <h2 id="product-explorer-heading">
              Explore Our Swimming Pool Products
            </h2>

            <p>
              Browse our range of swimming pool equipment,
              accessories and maintenance products by category.
            </p>
          </div>

          {/* SIDEBAR + CATEGORY CARDS */}

          <div className={styles.explorerLayout}>

            {/* ==================================
                LEFT SIDEBAR
            ================================== */}

            <aside
              className={styles.productSidebar}
              aria-label="Product category navigation"
            >
              {/* SEARCH */}

              <div className={styles.sidebarSearchBlock}>
                <h3>Search Products</h3>

                <div className={styles.sidebarSearch}>
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }
                    placeholder="Search products..."
                    aria-label="Search product categories"
                  />

                  {searchTerm ? (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                    >
                      <FaTimes />
                    </button>
                  ) : (
                    <span aria-hidden="true">
                      <FaSearch />
                    </span>
                  )}
                </div>
              </div>

              {/* CATEGORY LINKS */}

              <nav
                className={styles.sidebarNavigation}
                aria-label="Swimming pool product categories"
              >
                <h3>Product Categories</h3>

                <a
                  href="#all-product-categories"
                  className={styles.sidebarNavItem}
                >
                  <span>All Categories</span>

                  <span className={styles.sidebarNavCount}>
                    {safeCategories.length}
                  </span>
                </a>

                {filteredCategories.map((category) => (
                  <a
                    key={category._id || category.slug}
                    href={`#${getCategoryId(category.slug)}`}
                    className={styles.sidebarNavItem}
                  >
                    <span>{category.name}</span>

                    <FaArrowRight
                      className={styles.sidebarNavArrow}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>

              {/* SIDEBAR FOOTER */}

              <div className={styles.sidebarFooter}>
                <span>POOL CAPTAIN</span>

                <p>
                  Swimming Pool Equipment & Accessories
                </p>
              </div>
            </aside>

            {/* ==================================
                RIGHT CATEGORY GRID
            ================================== */}

            <div
              className={styles.explorerMainContent}
              id="all-product-categories"
            >
              {/* GRID HEADER */}

              <div className={styles.categoryGridHeader}>
                <div>
                  <span className={styles.resultsEyebrow}>
                    OUR COLLECTION
                  </span>

                  <h3>Browse Product Categories</h3>
                </div>

                <span className={styles.categoryTotalCount}>
                  {filteredCategories.length} Categories
                </span>
              </div>

              {/* CATEGORY CARDS */}

              {filteredCategories.length > 0 ? (
                <div className={styles.categoriesGrid}>
                  {filteredCategories.map(
                    (category, index) =>
                      renderCategoryCard(category, index)
                  )}
                </div>
              ) : (
                <div className={styles.noResults}>
                  <div className={styles.noResultsIcon}>
                    <FaSearch aria-hidden="true" />
                  </div>

                  <h3>No Categories Found</h3>

                  <p>
                    We could not find a category matching your search.
                    Try another search term.
                  </p>

                  <button
                    type="button"
                    onClick={clearSearch}
                    className={styles.resetButton}
                  >
                    View All Categories
                    <FaArrowRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.seoPremiumSection}
        aria-labelledby="product-seo-heading"
      >
        <div className={styles.seoContainer}>
          <span className={styles.sectionEyebrow}>
            SWIMMING POOL EQUIPMENT & ACCESSORIES
          </span>

          <h2 id="product-seo-heading">
            Swimming Pool Products for Residential and Commercial Pools
          </h2>

          <p>
            Pool Captain supplies swimming pool products and equipment
            in Karachi, Pakistan. Our product range covers pool pumps,
            filtration systems, water treatment chemicals, cleaning
            accessories, underwater lighting, heaters and heat pumps.
            These products support pool installation, routine maintenance
            and water circulation requirements.
          </p>

          <div className={styles.seoGrid}>
            <article className={styles.seoCard}>
              <div className={styles.seoCardNumber}>01</div>

              <h3>Pool Pumps & Filtration</h3>

              <p>
                Swimming pool circulation pumps, sand filters and
                filtration equipment for residential and commercial pools.
              </p>
            </article>

            <article className={styles.seoCard}>
              <div className={styles.seoCardNumber}>02</div>

              <h3>Pool Chemicals & Water Treatment</h3>

              <p>
                Pool water treatment products, chlorine, pH control
                chemicals and other maintenance supplies.
              </p>
            </article>

            <article className={styles.seoCard}>
              <div className={styles.seoCardNumber}>03</div>

              <h3>Cleaning Equipment & Accessories</h3>

              <p>
                Pool vacuum equipment, telescopic poles, brushes,
                nets, hoses and other cleaning accessories.
              </p>
            </article>

            <article className={styles.seoCard}>
              <div className={styles.seoCardNumber}>04</div>

              <h3>Pool Heating & Lighting</h3>

              <p>
                Swimming pool heaters, heat pumps and underwater
                lighting equipment for pool installations.
              </p>
            </article>
          </div>
        </div>
      </section>


            {/* ==================================
          POOL CLEANING ACCESSORIES
      ================================== */}

      <section
        className={styles.cleaningAccessoriesSection}
        aria-labelledby="cleaning-accessories-heading"
      >
        <div className={styles.cleaningAccessoriesContainer}>

          <div className={styles.cleaningAccessoriesHeading}>
            <span className={styles.sectionEyebrow}>
              POOL CLEANING & MAINTENANCE
            </span>

            <h2 id="cleaning-accessories-heading">
              Swimming Pool Cleaning Accessories
            </h2>

            <p>
              Explore essential swimming pool cleaning equipment
              and accessories supplied by Pool Captain in Karachi.
              From manual vacuum heads and flexible vacuum hoses
              to telescopic poles, leaf nets and pool brushes,
              find equipment for routine swimming pool cleaning
              and maintenance.
            </p>
          </div>

          <div className={styles.cleaningAccessoriesGrid}>
            {cleaningAccessories.map((item, index) => (
              <motion.article
                key={item.slug}
                className={styles.cleaningAccessoryCard}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 20,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.35,
                  delay: shouldReduceMotion
                    ? 0
                    : Math.min(index * 0.05, 0.2),
                }}
              >
                <div className={styles.cleaningAccessoryNumber}>
                  {(index + 1).toString().padStart(2, "0")}
                </div>

                <span className={styles.cleaningAccessoryLabel}>
                  POOL CLEANING EQUIPMENT
                </span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={styles.cleaningAccessoryLink}
                  aria-label={`Enquire about ${item.name}`}
                >
                  Enquire Now
                  <FaArrowRight aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </div>

          <div className={styles.cleaningAccessoriesFooter}>
            <h3>
              Looking for a Complete Swimming Pool Cleaning Kit?
            </h3>

            <p>
              Contact Pool Captain for information about pool
              vacuum equipment, cleaning brushes, leaf nets,
              telescopic poles, hoses and other swimming pool
              maintenance accessories in Karachi.
            </p>

            <Link
              href="/contact"
              className={styles.cleaningAccessoriesButton}
            >
              Contact Pool Captain
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}