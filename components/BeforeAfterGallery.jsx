"use client";

import "../styles/BeforeAfterGallery.css";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import {
  FaMapMarkerAlt,
  FaSwimmingPool,
  FaCheckCircle,
} from "react-icons/fa";

import { projectGalleryData } from "@/data/projectGalleryData";

export default function BeforeAfterGallery() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="project_gallery_section"
      aria-labelledby="project-gallery-heading"
    >
      <div className="project_gallery_container">

        {/* SECTION HEADING */}
        <motion.div
          className="project_gallery_heading"
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          <span className="gallery_tag">
            Pool Captain Projects
          </span>

          <h2 id="project-gallery-heading">
            Swimming Pool Construction & Renovation Projects Across Pakistan
          </h2>

          <p>
            Explore swimming pool construction, renovation, spa engineering
            and pool development projects completed for residential,
            commercial and resort properties across Karachi and Pakistan.
            Discover our approach to pool design, installation and
            long-term performance.
          </p>
        </motion.div>

        {/* PROJECT LIST */}
        <div className="project_gallery_grid">

          {projectGalleryData.map((project, index) => (

            <motion.article
              key={project.id}
              className="project_gallery_card"
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 35,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.08, 0.4),
              }}
              viewport={{
                once: true,
                amount: 0.1,
              }}
              itemScope
              itemType="https://schema.org/CreativeWork"
            >

              {/* PROJECT IMAGE SLIDER */}
              <div className="project_slider_wrapper">

                {project.images?.length > 0 && (

                  <Swiper
                    modules={[
                      Autoplay,
                      Pagination,
                      Navigation,
                    ]}
                    autoplay={
                      shouldReduceMotion || project.images.length < 2
                        ? false
                        : {
                            delay: 4500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                          }
                    }
                    pagination={
                      project.images.length > 1
                        ? { clickable: true }
                        : false
                    }
                    navigation={project.images.length > 1}
                    loop={project.images.length > 1}
                    className="project_swiper"
                    aria-label={`${project.title} project photographs`}
                  >

                    {project.images.map((img, i) => (

                      <SwiperSlide key={`${project.id}-${i}`}>

                        <div className="project_image_box">

                          <Image
                            src={img}
                            alt={`${project.title} - ${project.category} project in ${project.location}, Pakistan`}
                            fill
                            sizes="(max-width: 600px) 100vw, (max-width: 992px) 90vw, 650px"
                            unoptimized
                            loading="lazy"
                            style={{
                              objectFit: "cover",
                            }}
                          />

                        </div>

                      </SwiperSlide>

                    ))}

                  </Swiper>

                )}

              </div>

              {/* PROJECT DETAILS */}
              <div className="project_gallery_content">

                <div className="project_category">
                  <FaSwimmingPool aria-hidden="true" />
                  <span>{project.category}</span>
                </div>

                <h3 itemProp="name">
                  {project.title}
                </h3>

                <div
                  className="project_location"
                  itemProp="contentLocation"
                  itemScope
                  itemType="https://schema.org/Place"
                >
                  <FaMapMarkerAlt aria-hidden="true" />

                  <span itemProp="name">
                    {project.location}
                  </span>
                </div>

                <p itemProp="description">
                  {project.description}
                </p>

                {/* PROJECT FEATURES */}
                {project.features?.length > 0 && (

                  <ul className="project_features">

                    {project.features.map((feature, i) => (

                      <li key={`${project.id}-feature-${i}`}>

                        <FaCheckCircle aria-hidden="true" />

                        <span>{feature}</span>

                      </li>

                    ))}

                  </ul>

                )}

              </div>

            </motion.article>

          ))}

        </div>

      </div>
    </section>
  );
}