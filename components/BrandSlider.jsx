import Image from "next/image";
import styles from "../styles/BrandSlider.module.css";

const brands = [
  {
    name: "Minder",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/minder-australia-pool-filters-and-pool-pumps.webp",
  },
  {
    name: "Astral",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/astral-pool-equipment-accessories.webp",
  },
  {
    name: "Laswim",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/laswim-pool-accessories-pool-filters-pumps-cleaning-accessories.webp",
  },
  {
    name: "Hayward",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/Hayward_pool-products-and-accessories.webp",
  },
  {
    name: "FiveStar",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/five-star-pool-products-and-equipments.webp",
  },
  {
    name: "Coates Heaters",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/coates-water-pool-heater.webp",
  },
  {
    name: "Power World Heaters",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/power_world_heat_pump-swimming-pool.webp",
  },
  {
    name: "Hariya",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/hariya-steam-generators-sauna-room-accessories.webp",
  },
  {
    name: "Fanlan Sauna",
    logo: "https://poolproducts.s3.ap-southeast-2.amazonaws.com/brandImages/fanlan-sauna-generators-sauna-room-equipment-accessories.webp",
  },
];

export default function BrandSlider() {
  const sliderBrands = [...brands, ...brands];

  return (
    <section
      className={styles.brandSection}
      aria-labelledby="brand-section-title"
    >
      <div className={styles.brandContent}>
        <span className={styles.badge}>Trusted Equipment Brands</span>

        <h2 id="brand-section-title" className={styles.title}>
          Swimming Pool Equipment Brands We Supply
        </h2>

        <p className={styles.description}>
          Pool Captain supplies swimming pool equipment and accessories from
          established international brands. Our product range includes pool
          pumps, filtration systems, heating equipment, sauna accessories and
          other solutions for residential and commercial swimming pools in
          Karachi, Pakistan.
        </p>
      </div>

      <div
        className={styles.sliderWrapper}
        aria-label="Swimming pool equipment brands"
      >
        <div className={styles.brandTrack}>
          {sliderBrands.map((brand, index) => {
            const isDuplicate = index >= brands.length;

            return (
              <div
                className={styles.brandItem}
                key={`${brand.name}-${index}`}
                aria-hidden={isDuplicate ? "true" : undefined}
              >
                <Image
                  src={brand.logo}
                  alt={isDuplicate ? "" : `${brand.name} equipment brand`}
                  width={180}
                  height={90}
                  className={styles.logo}
                  sizes="180px"
                  unoptimized
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}