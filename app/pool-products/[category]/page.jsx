import { notFound } from "next/navigation";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import CategoryClient from "./CategoryClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams?.category;

  if (!categorySlug) {
    return {
      title: "Category Not Found | Pool Captain",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  await connectDB();

  const category = await Category.findOne({
    slug: categorySlug,
  })
    .select("name description seoMetaTags")
    .lean();

  if (!category) {
    return {
      title: "Category Not Found | Pool Captain",
      description: "The requested swimming pool product category could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const categoryName = category.name || categorySlug.replace(/-/g, " ");

  const title = `${categoryName} in Karachi | Pool Captain`;

  const description =
    category.description?.trim() ||
    `Explore ${categoryName} from Pool Captain in Karachi, Pakistan. Browse our swimming pool products and equipment range.`;

  const keywords = Array.isArray(category.seoMetaTags)
    ? category.seoMetaTags.filter(
        (keyword) =>
          typeof keyword === "string" && keyword.trim().length > 0
      )
    : [];

  const canonical = `/pool-products/${encodeURIComponent(categorySlug)}`;

  return {
    metadataBase: new URL("https://poolcaptain.pk"),

    title,

    description,

    ...(keywords.length > 0 && { keywords }),

    alternates: {
      canonical,
    },

    openGraph: {
      title,
      description,
      url: `https://poolcaptain.pk${canonical}`,
      siteName: "Pool Captain",
      locale: "en_PK",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams?.category;

  if (!categorySlug) {
    notFound();
  }

  await connectDB();

  const [products, category] = await Promise.all([
    Product.find({
      category: categorySlug,
    }).lean(),

    Category.findOne({
      slug: categorySlug,
    }).lean(),
  ]);

  // Return a proper 404 for categories that do not exist.
  if (!category) {
    notFound();
  }

  return (
    <CategoryClient
      products={JSON.parse(JSON.stringify(products))}
      seo={{
        ...category?.seo,
        seoMetaTags: category?.seoMetaTags || [],
      }}
      category={categorySlug}
    />
  );
}