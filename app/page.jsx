import HeroSlider from "@/components/HeroSlider";
import PoolServicesSection from "@/components/PoolServicesSection";
import StatsCounter from "@/components/StatsCounter";
import PoolProductsSection from "@/components/PoolProductsSection";
import WhyChoosePoolCaptain from "@/components/WhyChoosePoolCaptain";
import CommercialResidentialPoolSection from "@/components/CommercialResidentialPoolSection";

import ServiceCoverageSection from "@/components/ServiceCoverageSection";
import FAQComponent from "@/components/FAQComponent";
import { homefaqs } from "@/data/homefaqs";

export const metadata = {
  metadataBase: new URL("https://poolcaptain.pk"),

  title: "Pool Captain | Swimming Pool Construction & Maintenance in Karachi | ",

  description:
    "Pool Captain provides swimming pool construction, maintenance, cleaning, repairs and equipment supply in Karachi, Pakistan. Contact us for residential and commercial pool solutions.",

  alternates: {
    canonical: "https://poolcaptain.pk/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Pool Captain | Swimming Pool Construction & Maintenance in Karachi",
    description:
      "Explore professional swimming pool construction, maintenance, cleaning, repairs and equipment solutions across Karachi, Pakistan.",
    url: "https://poolcaptain.pk/",
    siteName: "Pool Captain",
    locale: "en_PK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Pool Captain | Swimming Pool Services in Karachi",
    description:
      "Swimming pool construction, maintenance, cleaning, repairs and equipment supply in Karachi, Pakistan.",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSlider />

      <PoolServicesSection />

      <PoolProductsSection />

      <StatsCounter />

      <WhyChoosePoolCaptain />

      <CommercialResidentialPoolSection />

      <ServiceCoverageSection />

      <FAQComponent faqs={homefaqs} />

     
    </main>
  );
}