
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";

import {
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaExpand,
  FaPlay,
  FaPause,
  FaVolumeMute,
  FaVolumeUp,
  FaImages,
} from "react-icons/fa";

import styles from "./gallery.module.css";

const LOGO_URL =
  "https://poolproducts.s3.ap-southeast-2.amazonaws.com/logo/logo.webp";

export default function GalleryClient() {
  const [media, setMedia] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isPlaying, setIsPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const videoRef = useRef(null);

  const currentItem =
    selectedIndex !== null ? media[selectedIndex] : null;

  const currentUrl = currentItem?.image || "";

  const isVideo = (url = "") =>
    /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  // =========================================
  // FETCH DYNAMIC GALLERY MEDIA
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchMedia = async () => {
      try {
        const response = await fetch("/api/gallery");

        if (!response.ok) {
          throw new Error(`Gallery API error: ${response.status}`);
        }

        const result = await response.json();

        if (isMounted) {
          setMedia(
            Array.isArray(result?.data)
              ? result.data.filter((item) => item?.image)
              : []
          );
        }
      } catch (error) {
        console.error("Gallery fetch error:", error);

        if (isMounted) {
          setMedia([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMedia();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================
  // LIGHTBOX NAVIGATION
  // =========================================

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setIsPlaying(true);
    setMuted(true);
  }, []);

  const next = useCallback(() => {
    setSelectedIndex((previous) => {
      if (previous === null || media.length === 0) return previous;

      return (previous + 1) % media.length;
    });

    setIsPlaying(true);
    setMuted(true);
  }, [media.length]);

  const prev = useCallback(() => {
    setSelectedIndex((previous) => {
      if (previous === null || media.length === 0) return previous;

      return (previous - 1 + media.length) % media.length;
    });

    setIsPlaying(true);
    setMuted(true);
  }, [media.length]);

  // =========================================
  // KEYBOARD CONTROLS
  // =========================================

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyboard = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [selectedIndex, closeLightbox, next, prev]);

  // =========================================
  // VIDEO CONTROLS
  // =========================================

  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    try {
      if (video.paused) {
        await video.play();
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Video playback error:", error);
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullScreen = () => {
    const element = document.querySelector(
      `.${styles.lightboxBox}`
    );

    if (!document.fullscreenElement) {
      element?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <main className={styles.galleryPage}>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className={styles.galleryHero}>

        <div className={styles.heroContent}>

          <span className={styles.heroEyebrow}>
            POOL CAPTAIN
            <span />
            OUR PROJECT COLLECTION
          </span>

          <h1>
            A Collection of
            <span> Exceptional Pool Projects</span>
          </h1>

          <p>
            Explore swimming pools, luxury jacuzzis, filtration
            systems, saunas, steam rooms and specialist pool
            installations showcased by Pool Captain.
          </p>

          <div className={styles.heroBottom}>

            <div className={styles.heroLine} />

            <span>
              DESIGN. QUALITY. EXPERIENCE.
            </span>

          </div>

        </div>

        <div className={styles.heroDecoration}>
          <div className={styles.heroCircle} />
          <div className={styles.heroCircleSmall} />
        </div>

      </section>

      {/* =====================================
          GALLERY INTRODUCTION
      ===================================== */}

      <section className={styles.gallerySection}>

        <div className={styles.sectionHeading}>

          <div>
            <span className={styles.sectionEyebrow}>
              EXPLORE OUR WORK
            </span>

            <h2>
              Our <span>Gallery</span>
            </h2>

            <p>
              A closer look at swimming pool installations,
              equipment and project details.
            </p>
          </div>

          {!loading && media.length > 0 && (
            <div className={styles.mediaCount}>
              <FaImages />
              <span>{media.length} Media Items</span>
            </div>
          )}

        </div>

        {/* =====================================
            LOADING STATE
        ===================================== */}

        {loading ? (

          <div className={styles.loaderGrid}>
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className={styles.skeletonCard}
              />
            ))}
          </div>

        ) : media.length > 0 ? (

          /* =====================================
              GALLERY GRID
          ===================================== */

          <div className={styles.galleryGrid}>

            {media.map((item, index) => {
              const url = item.image;
              const video = isVideo(url);

              return (
                <button
                  type="button"
                  key={item._id || `${url}-${index}`}
                  className={styles.galleryCard}
                  onClick={() => {
                    setSelectedIndex(index);
                    setIsPlaying(true);
                    setMuted(true);
                  }}
                  aria-label={`View gallery item ${index + 1}`}
                >

                  <div className={styles.imageWrapper}>

                    {video ? (

                      <video
                        src={url}
                        className={styles.galleryImg}
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                      />

                    ) : (

                      <Image
                        src={url}
                        alt={`Pool Captain swimming pool project and installation ${index + 1}`}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                        className={styles.galleryImg}
                        loading="lazy"
                        unoptimized
                      />

                    )}

                    {/* WATERMARK */}

                    <div className={styles.watermarkOverlay}>
                      <Image
                        src={LOGO_URL}
                        alt="Pool Captain"
                        fill
                        unoptimized
                        sizes="100px"
                        className={styles.watermarkLogo}
                      />
                    </div>

                    {/* VIDEO INDICATOR */}

                    {video && (
                      <div className={styles.videoIndicator}>
                        <FaPlay />
                      </div>
                    )}

                    {/* VIEW OVERLAY */}

                    <div className={styles.cardOverlay}>
                      <span>VIEW PROJECT</span>

                      <FaExpand />
                    </div>

                  </div>

                </button>
              );
            })}

          </div>

        ) : (

          /* =====================================
              EMPTY STATE
          ===================================== */

          <div className={styles.emptyState}>

            <FaImages />

            <h3>Gallery Coming Soon</h3>

            <p>
              Our project gallery is being updated.
              Please visit again soon.
            </p>

          </div>

        )}

      </section>

      {/* =====================================
          LIGHTBOX
      ===================================== */}

      {selectedIndex !== null && currentItem && (

        <div
          className={styles.lightbox}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >

          <div
            className={styles.lightboxBox}
            onClick={(event) => event.stopPropagation()}
          >

            {/* MEDIA */}

            {isVideo(currentUrl) ? (

              <video
                key={currentUrl}
                ref={videoRef}
                src={currentUrl}
                autoPlay
                muted={muted}
                playsInline
                controls={false}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className={styles.lightboxVideo}
              />

            ) : (

              <Image
                src={currentUrl}
                alt={`Pool Captain gallery image ${selectedIndex + 1}`}
                fill
                sizes="100vw"
                priority
                unoptimized
                className={styles.lightboxImg}
              />

            )}

            {/* WATERMARK */}

            <div
              className={`${styles.watermarkOverlay} ${styles.lightboxWatermark}`}
            >
              <Image
                src={LOGO_URL}
                width={150}
                height={150}
                alt="Pool Captain"
                unoptimized
              />
            </div>

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <FaTimes />
            </button>

            {/* LEFT NAVIGATION */}

            {media.length > 1 && (
              <button
                type="button"
                className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
                onClick={prev}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
            )}

            {/* RIGHT NAVIGATION */}

            {media.length > 1 && (
              <button
                type="button"
                className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                onClick={next}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            )}

            {/* MEDIA CONTROLS */}

            <div className={styles.mediaControls}>

              {isVideo(currentUrl) && (
                <>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? <FaPause /> : <FaPlay />}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                  >
                    {muted ? <FaVolumeMute /> : <FaVolumeUp />}
                  </button>

                </>
              )}

              <button
                type="button"
                onClick={toggleFullScreen}
                aria-label="Toggle fullscreen"
              >
                <FaExpand />
              </button>

            </div>

            {/* IMAGE COUNTER */}

            <div className={styles.imageCounter}>
              {selectedIndex + 1} / {media.length}
            </div>

          </div>

        </div>

      )}

    </main>
  );
}
