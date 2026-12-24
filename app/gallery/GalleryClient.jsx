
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

  // VIDEO LOADING / BUFFERING
  const [videoStatus, setVideoStatus] = useState("loading");

  // VIDEO TIMELINE
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // GALLERY FILTERS
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");

  const videoRef = useRef(null);

  // CHECK VIDEO
  const isVideo = (url = "") =>
    /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  // FORMAT VIDEO TIME
  const formatTime = (time) => {
    if (!Number.isFinite(time) || time < 0) {
      return "00:00";
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  };

  // RESET VIDEO TIMELINE
  const resetVideoTimeline = () => {
    setCurrentTime(0);
    setDuration(0);
  };

  // FILTER AND SORT MEDIA
  const filteredMedia = media
    .filter((item) => {
      const video = isVideo(item.image);

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "images" && !video) ||
        (activeFilter === "videos" && video);

      const fileName = item.key || item.image || "";

      const matchesSearch = fileName
        .toLowerCase()
        .includes(searchTerm.toLowerCase().trim());

      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      const dateA = new Date(a.uploadedAt || 0).getTime();
      const dateB = new Date(b.uploadedAt || 0).getTime();

      const nameA = (a.key || a.image || "").toLowerCase();
      const nameB = (b.key || b.image || "").toLowerCase();

      switch (sortOrder) {
        case "oldest":
          return dateA - dateB;

        case "name-asc":
          return nameA.localeCompare(nameB);

        case "name-desc":
          return nameB.localeCompare(nameA);

        case "latest":
        default:
          return dateB - dateA;
      }
    });

  // CURRENT LIGHTBOX ITEM
  const currentItem =
    selectedIndex !== null ? filteredMedia[selectedIndex] : null;

  const currentUrl = currentItem?.image || "";

  // FETCH GALLERY MEDIA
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

  // LIGHTBOX CLOSE
  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setIsPlaying(true);
    setMuted(true);
    setVideoStatus("loading");
    resetVideoTimeline();
  }, []);

  // NEXT MEDIA
  const next = useCallback(() => {
    setSelectedIndex((previous) => {
      if (previous === null || filteredMedia.length === 0) {
        return previous;
      }

      return (previous + 1) % filteredMedia.length;
    });

    setIsPlaying(true);
    setMuted(true);
    setVideoStatus("loading");
    resetVideoTimeline();
  }, [filteredMedia.length]);

  // PREVIOUS MEDIA
  const prev = useCallback(() => {
    setSelectedIndex((previous) => {
      if (previous === null || filteredMedia.length === 0) {
        return previous;
      }

      return (previous - 1 + filteredMedia.length) % filteredMedia.length;
    });

    setIsPlaying(true);
    setMuted(true);
    setVideoStatus("loading");
    resetVideoTimeline();
  }, [filteredMedia.length]);

  // KEYBOARD CONTROLS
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

  // PLAY / PAUSE
  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    try {
      if (video.paused) {
        if (video.readyState < 3) {
          setVideoStatus("loading");
        }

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

  // MUTE / UNMUTE
  const toggleMute = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  // UPDATE TIMELINE
  const handleVideoTimeUpdate = (event) => {
    const video = event.currentTarget;

    setCurrentTime(video.currentTime || 0);

    if (Number.isFinite(video.duration)) {
      setDuration(video.duration);
    }
  };

  // VIDEO METADATA
  const handleLoadedMetadata = (event) => {
    const video = event.currentTarget;

    if (Number.isFinite(video.duration)) {
      setDuration(video.duration);
    }
  };

  // SEEK VIDEO
  const handleSeek = (event) => {
    const video = videoRef.current;

    if (!video || !Number.isFinite(video.duration)) {
      return;
    }

    const newTime = Number(event.target.value);

    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // FULLSCREEN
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

  // RENDER
  return (
    <main className={styles.galleryPage}>

      {/* HERO SECTION */}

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
            <span>DESIGN. QUALITY. EXPERIENCE.</span>
          </div>
        </div>

        <div className={styles.heroDecoration}>
          <div className={styles.heroCircle} />
          <div className={styles.heroCircleSmall} />
        </div>
      </section>

      {/* GALLERY SECTION */}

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

              <span>
                {filteredMedia.length} / {media.length} Media Items
              </span>
            </div>
          )}
        </div>

        {/* FILTER TOOLBAR */}

        {!loading && media.length > 0 && (
          <div className={styles.filterToolbar}>

            <div className={styles.filterTabs}>
              {[
                { label: "All Media", value: "all" },
                { label: "Images", value: "images" },
                { label: "Videos", value: "videos" },
              ].map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.value);
                    setSelectedIndex(null);
                  }}
                  className={`${styles.filterTab} ${activeFilter === filter.value
                      ? styles.activeFilterTab
                      : ""
                    }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className={styles.filterActions}>

              <div className={styles.sortWrapper}>
                <select
                  value={sortOrder}
                  onChange={(event) => {
                    setSortOrder(event.target.value);
                    setSelectedIndex(null);
                  }}
                  aria-label="Sort gallery"
                  className={styles.sortSelect}
                >
                  <option value="latest">Latest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="name-asc">Filename A-Z</option>
                  <option value="name-desc">Filename Z-A</option>
                </select>
              </div>

              <div className={styles.searchWrapper}>
                <input
                  type="search"
                  placeholder="Search gallery..."
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setSelectedIndex(null);
                  }}
                  aria-label="Search gallery by filename"
                  className={styles.gallerySearch}
                />
              </div>

            </div>
          </div>
        )}

        {/* GALLERY LOADING */}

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

          filteredMedia.length > 0 ? (

            <div className={styles.galleryGrid}>

              {filteredMedia.map((item, index) => {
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
                      setVideoStatus("loading");
                      resetVideoTimeline();
                    }}
                    aria-label={`View gallery item ${index + 1}`}
                  >

                    <div className={styles.imageWrapper}>

                      {video ? (
                        item.thumbnail ? (
                          <Image
                            src={item.thumbnail}
                            alt={`Pool Captain video thumbnail ${index + 1}`}
                            fill
                            sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                            className={styles.galleryImg}
                            loading="lazy"
                            unoptimized
                          />
                        ) : (
                          <video
                            src={url}
                            muted
                            playsInline
                            preload="none"
                          />
                        )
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

            <div className={styles.emptyState}>
              <FaImages />
              <h3>No Matching Media Found</h3>
              <p>
                Try another search term or select a different filter.
              </p>
            </div>

          )

        ) : (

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

      {/* LIGHTBOX */}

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
                preload="metadata"

                onLoadStart={() => {
                  setVideoStatus("loading");
                  resetVideoTimeline();
                }}

                onLoadedMetadata={handleLoadedMetadata}

                onTimeUpdate={handleVideoTimeUpdate}

                onWaiting={() => setVideoStatus("buffering")}

                onCanPlay={() => setVideoStatus("ready")}

                onPlaying={() => {
                  setVideoStatus("ready");
                  setIsPlaying(true);
                }}

                onPause={() => setIsPlaying(false)}

                onEnded={() => setIsPlaying(false)}

                onError={() => setVideoStatus("error")}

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

            {/* INITIAL LOADING / ERROR */}

            {isVideo(currentUrl) &&
              (videoStatus === "loading" ||
                videoStatus === "error") && (

                <div className={styles.videoLoadingOverlay}>

                  {videoStatus === "error" ? (

                    <p className={styles.videoErrorText}>
                      Unable to load this video. Please try again.
                    </p>

                  ) : (

                    <>
                      <div className={styles.videoSpinner} />

                      <span className={styles.videoLoadingText}>
                        Loading video...
                      </span>
                    </>

                  )}

                </div>
              )}

            {/* BUFFERING NOTIFICATION */}

            {isVideo(currentUrl) &&
              videoStatus === "buffering" && (

                <div
                  className={styles.bufferingNotice}
                  role="status"
                  aria-live="polite"
                >
                  <div className={styles.bufferingSpinner} />

                  <span>
                    Buffering video... Please wait
                  </span>
                </div>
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

            {/* CLOSE */}

            <button
              type="button"
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <FaTimes />
            </button>

            {/* PREVIOUS */}

            {filteredMedia.length > 1 && (
              <button
                type="button"
                className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
                onClick={prev}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
            )}

            {/* NEXT */}

            {filteredMedia.length > 1 && (
              <button
                type="button"
                className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                onClick={next}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            )}

            {/* VIDEO CONTROLS */}

            {isVideo(currentUrl) && (

              <div className={styles.videoPlayerControls}>

                {/* TIMELINE */}

                <div className={styles.videoTimeline}>

                  <span className={styles.videoTime}>
                    {formatTime(currentTime)}
                  </span>

                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={Math.min(currentTime, duration || 0)}
                    onChange={handleSeek}
                    className={styles.videoProgress}
                    style={{
                      "--video-progress": duration
                        ? `${(currentTime / duration) * 100}%`
                        : "0%",
                    }}
                    aria-label="Video playback timeline"
                    disabled={!duration}
                  />

                  <span className={styles.videoTime}>
                    {formatTime(duration)}
                  </span>

                </div>

                {/* PLAYBACK BUTTONS */}

                <div className={styles.mediaControls}>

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

                  <button
                    type="button"
                    onClick={toggleFullScreen}
                    aria-label="Toggle fullscreen"
                  >
                    <FaExpand />
                  </button>

                </div>

              </div>
            )}

            {/* IMAGE FULLSCREEN */}

            {!isVideo(currentUrl) && (

              <div className={styles.mediaControls}>
                <button
                  type="button"
                  onClick={toggleFullScreen}
                  aria-label="Toggle fullscreen"
                >
                  <FaExpand />
                </button>
              </div>

            )}

            {/* IMAGE COUNTER */}

            <div className={styles.imageCounter}>
              {selectedIndex + 1} / {filteredMedia.length}
            </div>

          </div>
        </div>
      )}

    </main>
  );
}
