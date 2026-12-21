
import connectDB from "@/lib/mongodb";

import Service from "@/models/Service";
import Product from "@/models/Product";
import Category from "@/models/Category";
import Blog from "@/models/Blog";
import Project from "@/models/Project";

// Refresh sitemap every hour
export const revalidate = 3600;

const BASE_URL = "https://poolcaptain.pk";

// -----------------------------------------
// HELPER: Validate and format dates
// -----------------------------------------

function getValidDate(date) {
  if (!date) return undefined;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return undefined;
  }

  return parsedDate;
}

// -----------------------------------------
// HELPER: Generate URL
// -----------------------------------------

function createUrl(path) {
  return `${BASE_URL}${path}`;
}

// -----------------------------------------
// HELPER: Remove duplicate URLs
// -----------------------------------------

function removeDuplicateUrls(urls) {
  const uniqueUrls = new Map();

  for (const item of urls) {
    if (!item?.url) continue;

    const existing = uniqueUrls.get(item.url);

    // Keep the latest valid modification date
    if (
      !existing ||
      (
        item.lastModified &&
        (
          !existing.lastModified ||
          item.lastModified > existing.lastModified
        )
      )
    ) {
      uniqueUrls.set(item.url, item);
    }
  }

  return Array.from(uniqueUrls.values());
}

// -----------------------------------------
// MAIN SITEMAP
// -----------------------------------------

export default async function sitemap() {
  try {
    console.log("Generating Pool Captain sitemap...");

    await connectDB();

    // -------------------------------------
    // STATIC PAGES
    // -------------------------------------

    const staticPages = [
      "",
      "/about",
      "/pool-services",
      "/pool-products",
      "/contact",
      "/gallery",
      "/blogs",
      "/download",
      "/projects",
      "/pool-volume-calculator",
    ];

    const staticUrls = staticPages.map((path) => ({
      url: createUrl(path),
    }));

    // -------------------------------------
    // FETCH SERVICES
    // -------------------------------------

    const services = await Service.find(
      { slug: { $exists: true, $ne: "" } },
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean();

    const serviceUrls = services.map((service) => ({
      url: createUrl(
        `/pool-services/${encodeURIComponent(service.slug)}`
      ),
      lastModified: getValidDate(service.updatedAt),
    }));

    // -------------------------------------
    // FETCH PROJECTS
    // -------------------------------------

    const projects = await Project.find(
      { slug: { $exists: true, $ne: "" } },
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean();

    const projectUrls = projects.map((project) => ({
      url: createUrl(
        `/projects/${encodeURIComponent(project.slug)}`
      ),
      lastModified: getValidDate(project.updatedAt),
    }));

    // -------------------------------------
    // FETCH BLOGS
    // -------------------------------------

    const blogs = await Blog.find(
      { slug: { $exists: true, $ne: "" } },
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean();

    const blogUrls = blogs.map((blog) => ({
      url: createUrl(
        `/blogs/${encodeURIComponent(blog.slug)}`
      ),
      lastModified: getValidDate(blog.updatedAt),
    }));

    // -------------------------------------
    // FETCH CATEGORIES
    // -------------------------------------

    const categories = await Category.find(
      { slug: { $exists: true, $ne: "" } },
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean();

    const categoryUrls = categories.map((category) => ({
      url: createUrl(
        `/pool-products/${encodeURIComponent(category.slug)}`
      ),
      lastModified: getValidDate(category.updatedAt),
    }));

    // -------------------------------------
    // CATEGORY LOOKUP
    // Supports category slug strings,
    // populated objects and ObjectIds.
    // -------------------------------------

    const categoryMap = new Map();

    categories.forEach((category) => {
      if (category._id && category.slug) {
        categoryMap.set(
          String(category._id),
          category.slug
        );
      }
    });

    // -------------------------------------
    // FETCH PRODUCTS
    // -------------------------------------

    const products = await Product.find(
      { slug: { $exists: true, $ne: "" } },
      {
        slug: 1,
        category: 1,
        updatedAt: 1,
      }
    ).lean();

    // -------------------------------------
    // GENERATE PRODUCT URLS
    // -------------------------------------

    const productUrls = products
      .map((product) => {
        let categorySlug = null;

        const category = product.category;

        if (typeof category === "string") {
          // Category stored directly as slug
          categorySlug = category;

          // If the string is an ObjectId, resolve its slug
          if (categoryMap.has(category)) {
            categorySlug = categoryMap.get(category);
          }
        }

        else if (
          category &&
          typeof category === "object"
        ) {
          // Populated category object
          if (category.slug) {
            categorySlug = category.slug;
          }

          // Object containing only an ID
          else if (category._id) {
            categorySlug = categoryMap.get(
              String(category._id)
            );
          }
        }

        // Skip products without a valid category
        if (!categorySlug || !product.slug) {
          console.warn(
            "Skipping product with missing category or slug:",
            product._id
          );

          return null;
        }

        return {
          url: createUrl(
            `/pool-products/${encodeURIComponent(categorySlug)}/${encodeURIComponent(product.slug)}`
          ),

          lastModified: getValidDate(product.updatedAt),
        };
      })
      .filter(Boolean);

    // -------------------------------------
    // COMBINE ALL URLS
    // -------------------------------------

    const allUrls = [
      ...staticUrls,
      ...serviceUrls,
      ...projectUrls,
      ...blogUrls,
      ...categoryUrls,
      ...productUrls,
    ];

    // -------------------------------------
    // REMOVE DUPLICATES
    // -------------------------------------

    const finalUrls = removeDuplicateUrls(allUrls);

    // -------------------------------------
    // LOG SITEMAP INFORMATION
    // -------------------------------------

    console.log("--------------------------------");
    console.log("POOL CAPTAIN SITEMAP GENERATED");
    console.log("Static pages:", staticUrls.length);
    console.log("Services:", serviceUrls.length);
    console.log("Projects:", projectUrls.length);
    console.log("Blogs:", blogUrls.length);
    console.log("Categories:", categoryUrls.length);
    console.log("Products:", productUrls.length);
    console.log("Total unique URLs:", finalUrls.length);
    console.log("--------------------------------");

    return finalUrls;

  } catch (error) {
    console.error(
      "POOL CAPTAIN SITEMAP GENERATION ERROR:",
      error
    );

    // Do not silently publish an empty sitemap
    throw error;
  }
}
