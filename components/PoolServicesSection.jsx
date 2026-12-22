import Link from "next/link";
import "../styles/PoolServicesSection.css";

const services = [
  {
    number: "01",
    title: "Swimming Pool Construction in Karachi",
    description:
      "Complete swimming pool construction in Karachi, including design, structural work, waterproofing, plumbing and professional installation for residential and commercial properties.",
    image:
      "https://poolservicesimages.s3.ap-southeast-2.amazonaws.com/pool-construction.webp",
    alt: "Swimming pool construction project by Pool Captain in Karachi",
    href: "/pool-services/pool-construction",
  },
  {
    number: "02",
    title: "Swimming Pool Filtration Systems",
    description:
      "Reliable pool filtration solutions, including sand filters, circulation pumps, piping and filtration plant installation for clean and properly circulated pool water.",
    image:
      "https://poolservicesimages.s3.ap-southeast-2.amazonaws.com/filtration-system-installation.webp",
    alt: "Swimming pool filtration system and sand filter installation",
    href: "/pool-services/pool-filtration",
  },
  {
    number: "03",
    title: "Swimming Pool Repair & Renovation",
    description:
      "Swimming pool repair and renovation services, including plumbing repairs, leakage solutions, waterproofing, tile replacement and equipment restoration.",
    image:
      "https://poolservicesimages.s3.ap-southeast-2.amazonaws.com/pool-repair.webp",
    alt: "Swimming pool repair and renovation work",
    href: "/pool-services/pool-repair",
  },
  {
    number: "04",
    title: "Swimming Pool Maintenance in Karachi",
    description:
      "Professional pool maintenance in Karachi, covering cleaning, vacuuming, water testing, chemical balancing, algae removal and filtration system inspection.",
    image:
      "https://poolservicesimages.s3.ap-southeast-2.amazonaws.com/pool-maintenance-2.webp",
    alt: "Professional swimming pool cleaning and maintenance",
    href: "/pool-services/pool-maintenance",
  },
  {
    number: "05",
    title: "Swimming Pool Equipment Supply in Karachi",
    description:
      "Supply and installation of swimming pool pumps, filters, cleaning accessories, underwater lights and essential equipment for residential and commercial pools.",
    image:
      "https://poolservicesimages.s3.ap-southeast-2.amazonaws.com/poolequipmentsupply.webp",
    alt: "Swimming pool pumps, filters and equipment supplied by Pool Captain",
    href: "/swimming-pool-products",
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Swimming Pool Services by Pool Captain",
  description:
    "Swimming pool construction, filtration, repair, maintenance and equipment supply services in Karachi, Pakistan.",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: `https://poolcaptain.pk${service.href}`,
  })),
};

export default function PoolServicesSection() {
  return (
    <section
      className="pool-services-section"
      aria-labelledby="pool-services-heading"
    >
      <div className="pool-services-container">

        {/* SECTION INTRO */}
        <div className="pool-services-intro">
          <span className="pool-services-eyebrow">
            OUR EXPERTISE
          </span>

          <h2 id="pool-services-heading">
            Swimming Pool Construction &amp; Services in Karachi
          </h2>

          <span
            className="pool-services-divider"
            aria-hidden="true"
          />

          <p>
            Pool Captain provides professional swimming pool construction,
            maintenance, repair and equipment solutions in Karachi. From
            complete pool installations to filtration systems and routine
            maintenance, we deliver practical solutions for residential and
            commercial swimming pools.
          </p>
        </div>

        {/* SERVICES */}
        <div className="pool-services-content">

          <div className="pool-services-subheading">
            <div>
              <span className="pool-services-small-label">
                WHAT WE DO
              </span>

              <h3>Our Swimming Pool Services</h3>
            </div>

            <p>
              Complete swimming pool solutions, supported by technical
              expertise and professional workmanship.
            </p>
          </div>

          {/* SERVICE CARDS */}
          <div className="pool-services-grid">
            {services.map((service) => (
              <article
                className="pool-service-card"
                key={service.number}
              >
                <Link
                  href={service.href}
                  className="pool-service-image-link"
                  aria-label={`Explore ${service.title}`}
                >
                  <div className="pool-service-image-wrapper">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width="900"
                      height="650"
                      loading="lazy"
                      decoding="async"
                    />

                    <span className="pool-service-number">
                      {service.number}
                    </span>
                  </div>
                </Link>

                <div className="pool-service-card-content">

                  <h4>
                    <Link href={service.href}>
                      {service.title}
                    </Link>
                  </h4>

                  <p>{service.description}</p>

                  <Link
                    href={service.href}
                    className="pool-service-link"
                    aria-label={`Explore ${service.title}`}
                  >
                    Explore Service
                    <span aria-hidden="true">→</span>
                  </Link>

                </div>
              </article>
            ))}
          </div>

          {/* ALL SERVICES CTA */}
          <div className="pool-services-footer">
            <p>
              Looking for a complete swimming pool solution?
            </p>

            <Link
              href="/pool-services"
              className="pool-services-main-button"
            >
              View All Services
              <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>
      </div>

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}