
import GalleryWrapper from "./GalleryWrapper";

export const metadata = {
  metadataBase: new URL("https://poolcaptain.pk"),

  title: "Swimming Pool Projects Gallery in Karachi | Pool Captain",

  description:
    "Explore Pool Captain's swimming pool projects in Karachi, including luxury pool construction, jacuzzi installations, filtration systems, steam rooms and premium pool equipment.",

  keywords: [
    "swimming pool projects Karachi",
    "swimming pool gallery Karachi",
    "swimming pool construction projects",
    "luxury swimming pools Karachi",
    "jacuzzi installation Karachi",
    "steam room projects Karachi",
    "Pool Captain projects",
  ],

  alternates: {
    canonical: "/gallery",
  },

  openGraph: {
    title: "Swimming Pool Projects Gallery in Karachi | Pool Captain",
    description:
      "Discover swimming pool construction, jacuzzi installations, steam rooms and pool projects completed by Pool Captain in Karachi.",
    url: "https://poolcaptain.pk/gallery",
    siteName: "Pool Captain",
    locale: "en_PK",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function Page() {
  return <GalleryWrapper />;
}
