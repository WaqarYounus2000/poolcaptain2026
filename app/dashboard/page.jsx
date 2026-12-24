"use client";

import { useEffect, useRef, useState } from "react";
import "./dashboard.css";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("gallery");

  const [items, setItems] = useState([]);
  const [files, setFiles] = useState([]);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingKey, setDeletingKey] = useState(null);

  const [selected, setSelected] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadResults, setUploadResults] = useState([]);

  const [galleryError, setGalleryError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [mediaFilter, setMediaFilter] = useState("all");

  const fileInputRef = useRef(null);

  // ================= FETCH GALLERY =================

  const fetchItems = async (showLoader = true) => {
    if (showLoader) setLoading(true);

    try {
      const res = await fetch("/api/gallery", {
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to load gallery.");
      }

      const galleryItems = Array.isArray(data.data) ? data.data : [];

      setItems(galleryItems);
      setGalleryError("");

      return galleryItems;
    } catch (error) {
      console.error("GALLERY FETCH ERROR:", error);
      setGalleryError(error.message || "Unable to load gallery.");
      return null;
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // ================= HELPERS =================

  const isVideo = (item) => {
    const url = item?.image || item?.key || "";

    return (
      item?.type === "video" ||
      /\.(mp4|mov|webm|ogg|m4v)(\?.*)?$/i.test(url)
    );
  };

  const getFileName = (item) => {
    const value = item?.key || item?.image || "";
    return value.split("/").pop();
  };

  const getUploadedKey = (data) => {
    return (
      data?.key ||
      data?.data?.key ||
      data?.file?.key ||
      data?.data?.file?.key ||
      null
    );
  };

  const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));


  // ================= VIDEO THUMBNAIL GENERATION =================

  const generateVideoThumbnail = (file) => {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      const objectUrl = URL.createObjectURL(file);

      let finished = false;

      const cleanup = () => {
        video.pause();
        video.removeAttribute("src");
        video.load();
        URL.revokeObjectURL(objectUrl);
      };

      const fail = (message) => {
        if (finished) return;
        finished = true;
        cleanup();
        reject(new Error(message));
      };

      const timeout = setTimeout(() => {
        fail("Thumbnail generation timed out.");
      }, 30000);

      video.preload = "auto";
      video.muted = true;
      video.playsInline = true;

      video.onloadedmetadata = () => {
        const targetTime = Math.min(
          2,
          Math.max(0, video.duration * 0.1)
        );

        if (!Number.isFinite(video.duration)) {
          fail("Unable to read video duration.");
          return;
        }

        video.currentTime = targetTime;
      };

      video.onseeked = () => {
        if (finished) return;

        try {
          const canvas = document.createElement("canvas");

          const maxWidth = 640;
          const scale = Math.min(
            1,
            maxWidth / video.videoWidth
          );

          canvas.width = Math.round(video.videoWidth * scale);
          canvas.height = Math.round(video.videoHeight * scale);

          const context = canvas.getContext("2d");

          if (!context) {
            fail("Unable to create thumbnail.");
            return;
          }

          context.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
          );

          canvas.toBlob(
            (blob) => {
              if (finished) return;

              if (!blob) {
                fail("Unable to generate WebP thumbnail.");
                return;
              }

              finished = true;
              clearTimeout(timeout);
              cleanup();

              resolve(blob);
            },
            "image/webp",
            0.80
          );

        } catch (error) {
          fail(error.message);
        }
      };

      video.onerror = () => {
        fail("Unable to read this video for thumbnail generation.");
      };

      video.src = objectUrl;
      video.load();
    });
  };


  // ================= THUMBNAIL S3 UPLOAD =================

  const uploadThumbnail = async (blob, videoKey) => {
    const thumbnailName = `${videoKey}.webp`;

    const urlResponse = await fetch("/api/upload-url", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fileName: thumbnailName,
        fileType: "image/webp",
        folder: "thumbnails",
      }),
    });

    const urlData = await urlResponse.json();

    if (!urlResponse.ok || !urlData.success) {
      throw new Error(
        urlData.message || "Unable to prepare thumbnail upload."
      );
    }

    const s3Response = await fetch(urlData.uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Type": "image/webp",
      },
      body: blob,
    });

    if (!s3Response.ok) {
      throw new Error("Thumbnail S3 upload failed.");
    }

    return urlData.key;
  };


  // ================= UPLOAD =================

  // ================= UPLOAD =================


  // ================= UPLOAD =================

  const uploadFiles = async () => {
    if (!files.length) {
      setUploadStatus("Please select at least one file.");
      return;
    }

    if (uploading) return;

    setUploading(true);
    setUploadProgress(0);
    setUploadResults([]);
    setUploadStatus("Preparing upload...");

    const results = [];
    let successful = 0;

    try {
      const initialItems = await fetchItems(false);

      if (!initialItems) {
        throw new Error(
          "Could not check the gallery before uploading. Please try again."
        );
      }

      const initialKeys = new Set(
        initialItems.map((item) => item.key).filter(Boolean)
      );

      for (let index = 0; index < files.length; index++) {
        const currentFile = files[index];

        setUploadStatus(
          `Uploading ${index + 1} of ${files.length}: ${currentFile.name}`
        );

        try {
          // STEP 1: REQUEST ORIGINAL FILE UPLOAD URL

          const urlResponse = await fetch("/api/upload-url", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fileName: currentFile.name,
              fileType: currentFile.type,
            }),
          });

          const urlData = await urlResponse.json();

          if (!urlResponse.ok || !urlData.success) {
            throw new Error(
              urlData.message || "Unable to prepare upload."
            );
          }

          // STEP 2: UPLOAD ORIGINAL FILE TO S3

          const s3Response = await fetch(urlData.uploadUrl, {
            method: "PUT",
            headers: {
              "Content-Type": currentFile.type,
            },
            body: currentFile,
          });

          if (!s3Response.ok) {
            throw new Error(
              `S3 upload failed. Status: ${s3Response.status}`
            );
          }

          const uploadedKey = urlData.key;

          // STEP 3: GENERATE AND UPLOAD VIDEO THUMBNAIL

          let thumbnailMessage = "Thumbnail not required.";

          if (currentFile.type.startsWith("video/")) {
            try {
              setUploadStatus(
                `Generating thumbnail: ${currentFile.name}`
              );

              const thumbnailBlob =
                await generateVideoThumbnail(currentFile);

              await uploadThumbnail(
                thumbnailBlob,
                uploadedKey
              );

              thumbnailMessage = "Thumbnail generated successfully.";

            } catch (thumbnailError) {
              console.error(
                "THUMBNAIL ERROR:",
                thumbnailError
              );

              thumbnailMessage =
                "Video uploaded, but thumbnail generation failed.";
            }
          }

          // STEP 4: VERIFY ORIGINAL FILE IN GALLERY

          let verifiedItem = null;

          for (let attempt = 0; attempt < 3; attempt++) {
            await sleep(800);

            const updatedItems = await fetchItems(false);

            if (!updatedItems) continue;

            verifiedItem = updatedItems.find(
              (item) => item.key === uploadedKey
            );

            if (!verifiedItem) {
              verifiedItem = updatedItems.find(
                (item) =>
                  item.key &&
                  !initialKeys.has(item.key) &&
                  !results.some(
                    (result) => result.key === item.key
                  )
              );
            }

            if (verifiedItem) break;
          }

          if (!verifiedItem) {
            throw new Error(
              "Upload completed, but the file could not be verified in the gallery."
            );
          }

          successful++;

          results.push({
            name: currentFile.name,
            key: verifiedItem.key,
            status: "success",
            message: `Uploaded and verified. ${thumbnailMessage}`,
          });

        } catch (error) {
          console.error(
            `UPLOAD ERROR (${currentFile.name}):`,
            error
          );

          results.push({
            name: currentFile.name,
            status: "error",
            message: error.message || "Upload failed",
          });
        }

        setUploadResults([...results]);

        setUploadProgress(
          Math.round(((index + 1) / files.length) * 100)
        );
      }

      await fetchItems(false);

      if (successful === files.length) {
        setUploadStatus(
          `All ${successful} file(s) uploaded and verified successfully.`
        );
      } else if (successful > 0) {
        setUploadStatus(
          `${successful} of ${files.length} files uploaded and verified. Some uploads failed.`
        );
      } else {
        setUploadStatus(
          "No files were successfully verified."
        );
      }

      if (successful > 0) {
        setFiles([]);

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }

    } catch (error) {
      console.error("UPLOAD PROCESS ERROR:", error);

      setUploadStatus(
        error.message || "Something went wrong during upload."
      );

    } finally {
      setUploading(false);
    }
  };


  // ================= DELETE SINGLE ITEM =================

  const deleteItem = async (key) => {
    if (!key || deletingKey) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this media?"
    );

    if (!confirmed) return;

    setDeletingKey(key);

    try {
      const res = await fetch("/api/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ key }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.error || data.success === false) {
        throw new Error(data.error || "Unable to delete media.");
      }

      setSelected((prev) => prev.filter((item) => item !== key));

      await fetchItems(false);
    } catch (error) {
      console.error("DELETE ERROR:", error);
      alert(error.message || "Delete failed.");
    } finally {
      setDeletingKey(null);
    }
  };

  // ================= SELECT MEDIA =================

  const toggleSelect = (key) => {
    setSelected((prev) =>
      prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key]
    );
  };

  const selectAll = () => {
    const visibleKeys = filteredItems
      .map((item) => item.key)
      .filter(Boolean);

    const allSelected =
      visibleKeys.length > 0 &&
      visibleKeys.every((key) => selected.includes(key));

    if (allSelected) {
      setSelected((prev) =>
        prev.filter((key) => !visibleKeys.includes(key))
      );
    } else {
      setSelected((prev) =>
        [...new Set([...prev, ...visibleKeys])]
      );
    }
  };


  /////////////////////////////////////////////////////

  const [loggingOut, setLoggingOut] = useState(false);

  // ================= LOGOUT =================

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const res = await fetch("/api/logout", {
        method: "POST",
      });

      if (!res.ok) {
        throw new Error("Unable to logout. Please try again.");
      }

      window.location.href = "/login";
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      alert(error.message || "Logout failed.");
      setLoggingOut(false);
    }
  };
  /////////////////////////////////////////////////////
  // ================= MULTIPLE DELETE =================

  const deleteSelected = async () => {
    if (!selected.length || deletingKey === "bulk") return;

    const confirmed = window.confirm(
      `Permanently delete ${selected.length} selected media file(s)?`
    );

    if (!confirmed) return;

    setDeletingKey("bulk");

    let failed = [];

    try {
      for (const key of selected) {
        try {
          const res = await fetch("/api/delete", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ key }),
          });

          const data = await res.json().catch(() => ({}));

          if (!res.ok || data.error || data.success === false) {
            throw new Error(data.error || "Delete failed");
          }
        } catch (error) {
          failed.push(key);
          console.error("BULK DELETE ERROR:", key, error);
        }
      }

      setSelected(failed);

      await fetchItems(false);

      if (failed.length) {
        alert(
          `${selected.length - failed.length} file(s) deleted. ${failed.length} file(s) could not be deleted.`
        );
      } else {
        alert("Selected media deleted successfully.");
      }
    } finally {
      setDeletingKey(null);
    }
  };

  // ================= FILTER GALLERY =================

  const filteredItems = items.filter((item) => {
    const video = isVideo(item);

    const matchesType =
      mediaFilter === "all" ||
      (mediaFilter === "images" && !video) ||
      (mediaFilter === "videos" && video);

    const matchesSearch = getFileName(item)
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    return matchesType && matchesSearch;
  });

  const imageCount = items.filter((item) => !isVideo(item)).length;
  const videoCount = items.filter((item) => isVideo(item)).length;

  // ================= FILE SELECTION =================

  const handleFileSelection = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    setFiles(selectedFiles);
    setUploadResults([]);
    setUploadProgress(0);
    setUploadStatus("");
  };

  // ================= DASHBOARD =================

  return (
    <main className="dashboard">

      {/* HEADER */}

      <header className="dashboard-header">
        <div className="dashboard-header-actions">

          <button
            className="refresh-btn"
            onClick={() => fetchItems()}
            disabled={loading || uploading || loggingOut}
          >
            ↻ <span>Refresh Gallery</span>
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Logging out..." : "⇥ Logout"}
          </button>

        </div>
        <div>
          <span className="dashboard-eyebrow">POOL CAPTAIN MANAGEMENT</span>
          <h1>Media Dashboard</h1>
          <p>Manage your gallery images, videos and media uploads.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={() => fetchItems()}
          disabled={loading || uploading}
        >
          ↻ <span>Refresh Gallery</span>
        </button>
      </header>

      {/* NAVIGATION */}

      <nav className="dashboard-tabs">
        <button
          className={activeTab === "gallery" ? "active" : ""}
          onClick={() => setActiveTab("gallery")}
        >
          <span>▦</span> Gallery
        </button>

        <button
          className={activeTab === "upload" ? "active" : ""}
          onClick={() => setActiveTab("upload")}
        >
          <span>↑</span> Upload Media
        </button>

        <button
          className={activeTab === "settings" ? "active" : ""}
          onClick={() => setActiveTab("settings")}
        >
          <span>⚙</span> Settings
        </button>
      </nav>

      {/* ================= GALLERY ================= */}

      {activeTab === "gallery" && (
        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>Media Library</h2>
              <p>View, select and manage your uploaded media.</p>
            </div>

            <button
              className="primary-btn"
              onClick={() => setActiveTab("upload")}
            >
              + Upload New Media
            </button>
          </div>

          {/* STATISTICS */}

          <div className="dashboard-stats">

            <div className="stat-card">
              <div className="stat-icon">▦</div>
              <div>
                <span>Total Media</span>
                <strong>{items.length}</strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">▧</div>
              <div>
                <span>Images</span>
                <strong>{imageCount}</strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">▷</div>
              <div>
                <span>Videos</span>
                <strong>{videoCount}</strong>
              </div>
            </div>

          </div>

          {/* FILTER TOOLBAR */}

          <div className="gallery-toolbar">

            <div className="gallery-filters">
              {["all", "images", "videos"].map((filter) => (
                <button
                  key={filter}
                  className={mediaFilter === filter ? "active" : ""}
                  onClick={() => setMediaFilter(filter)}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="gallery-search"
              placeholder="Search media filename..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

          </div>

          {/* BULK ACTIONS */}

          <div className="gallery-actions">

            <label className="select-all">
              <input
                type="checkbox"
                checked={
                  filteredItems.length > 0 &&
                  filteredItems.every((item) =>
                    selected.includes(item.key)
                  )
                }
                onChange={selectAll}
              />
              Select All
            </label>

            <span className="media-result-count">
              Showing {filteredItems.length} of {items.length} files
            </span>

            {selected.length > 0 && (
              <button
                className="bulk-delete-btn"
                onClick={deleteSelected}
                disabled={deletingKey === "bulk"}
              >
                {deletingKey === "bulk"
                  ? "Deleting..."
                  : `Delete Selected (${selected.length})`}
              </button>
            )}

          </div>

          {/* ERROR */}

          {galleryError && (
            <div className="dashboard-error">
              {galleryError}
              <button onClick={() => fetchItems()}>Try Again</button>
            </div>
          )}

          {/* LOADING */}

          {loading ? (
            <div className="gallery-loading">
              <div className="loader"></div>
              <p>Loading your media library...</p>
            </div>
          ) : filteredItems.length > 0 ? (

            <div className="media-grid">

              {filteredItems.map((item) => {
                const video = isVideo(item);

                return (
                  <article className="media-card" key={item.key}>

                    <div className="media-preview">

                      {video ? (
                        <>
                          <video
                            src={item.image}
                            poster={item.thumbnail || undefined}
                            muted
                            preload="none"
                            playsInline
                          />
                          <span className="media-play-icon">▶</span>
                          <span className="media-type-badge">VIDEO</span>
                        </>
                      ) : (
                        <img
                          src={item.image}
                          alt={getFileName(item)}
                          loading="lazy"
                        />
                      )}

                      <label className="media-checkbox">
                        <input
                          type="checkbox"
                          checked={selected.includes(item.key)}
                          onChange={() => toggleSelect(item.key)}
                        />
                      </label>

                    </div>

                    <div className="media-card-details">

                      <div className="media-filename" title={item.key}>
                        {getFileName(item)}
                      </div>

                      <div className="media-card-footer">
                        <span className="media-file-type">
                          {video ? "Video" : "Image"}
                        </span>

                        <button
                          className="delete-btn"
                          onClick={() => deleteItem(item.key)}
                          disabled={
                            deletingKey === item.key ||
                            deletingKey === "bulk"
                          }
                        >
                          {deletingKey === item.key
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>

                    </div>

                  </article>
                );
              })}

            </div>

          ) : (
            <div className="empty-gallery">
              <div className="empty-gallery-icon">▦</div>
              <h3>No media found</h3>
              <p>
                {items.length
                  ? "Try changing your search or filter."
                  : "Your media library is currently empty."}
              </p>

              {items.length === 0 && (
                <button
                  className="primary-btn"
                  onClick={() => setActiveTab("upload")}
                >
                  Upload Your First Media
                </button>
              )}
            </div>
          )}

        </section>
      )}

      {/* ================= UPLOAD ================= */}

      {activeTab === "upload" && (
        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>Upload Media</h2>
              <p>Add images and videos to your Pool Captain gallery.</p>
            </div>
          </div>

          <div className="upload-layout">

            <div className="upload-card">

              <div className="upload-card-heading">
                <div className="upload-heading-icon">↑</div>
                <div>
                  <h3>Upload your files</h3>
                  <p>Select one or multiple images or videos.</p>
                </div>
              </div>

              <label className="upload-dropzone">

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileSelection}
                  disabled={uploading}
                />

                <div className="upload-cloud-icon">☁</div>

                <strong>
                  Click to browse your files
                </strong>

                <span>
                  Select images or videos from your device
                </span>

                <small>
                  Supported formats depend on your upload API and storage configuration.
                </small>

              </label>

              {/* SELECTED FILES */}

              {files.length > 0 && (
                <div className="selected-files">

                  <div className="selected-files-heading">
                    <strong>Selected Files</strong>
                    <span>{files.length} file(s)</span>
                  </div>

                  {files.map((file, index) => (
                    <div className="selected-file" key={`${file.name}-${index}`}>

                      <div className="selected-file-icon">
                        {file.type.startsWith("video/") ? "▷" : "▧"}
                      </div>

                      <div className="selected-file-info">
                        <strong>{file.name}</strong>
                        <span>
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </span>
                      </div>

                      {!uploading && (
                        <button
                          className="remove-file-btn"
                          onClick={() =>
                            setFiles((prev) =>
                              prev.filter((_, i) => i !== index)
                            )
                          }
                          aria-label={`Remove ${file.name}`}
                        >
                          ×
                        </button>
                      )}

                    </div>
                  ))}

                </div>
              )}

              {/* PROGRESS */}

              {uploading && (
                <div className="upload-progress-section">

                  <div className="progress-heading">
                    <span>{uploadStatus}</span>
                    <strong>{uploadProgress}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>

                </div>
              )}

              {/* UPLOAD STATUS */}

              {uploadStatus && !uploading && (
                <div
                  className={`upload-status ${uploadResults.some((result) => result.status === "error")
                    ? "status-warning"
                    : uploadResults.length &&
                      uploadResults.every((result) => result.status === "success")
                      ? "status-success"
                      : "status-info"
                    }`}
                >
                  {uploadStatus}
                </div>
              )}

              {/* INDIVIDUAL RESULTS */}

              {uploadResults.length > 0 && (
                <div className="upload-results">

                  <h4>Upload Results</h4>

                  {uploadResults.map((result, index) => (
                    <div className="upload-result" key={`${result.name}-${index}`}>

                      <div>
                        <strong>{result.name}</strong>
                        <span>{result.message}</span>
                      </div>

                      <span
                        className={
                          result.status === "success"
                            ? "result-success"
                            : "result-error"
                        }
                      >
                        {result.status === "success"
                          ? "Verified"
                          : "Failed"}
                      </span>

                    </div>
                  ))}

                </div>
              )}

              {/* BUTTONS */}

              <div className="upload-buttons">

                <button
                  className="secondary-btn"
                  onClick={() => {
                    setFiles([]);
                    setUploadResults([]);
                    setUploadStatus("");
                    setUploadProgress(0);

                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  disabled={uploading || files.length === 0}
                >
                  Clear Files
                </button>

                <button
                  className="primary-btn upload-submit-btn"
                  onClick={uploadFiles}
                  disabled={uploading || files.length === 0}
                >
                  {uploading
                    ? "Uploading..."
                    : `Upload ${files.length || ""} File(s)`}
                </button>

              </div>

            </div>

            {/* UPLOAD INFORMATION */}

            <aside className="upload-info-card">

              <h3>Upload Information</h3>

              <div className="upload-info-item">
                <span>01</span>
                <div>
                  <strong>Select Media</strong>
                  <p>Choose one or multiple files from your device.</p>
                </div>
              </div>

              <div className="upload-info-item">
                <span>02</span>
                <div>
                  <strong>Upload to Storage</strong>
                  <p>Files are sent to your configured upload API.</p>
                </div>
              </div>

              <div className="upload-info-item">
                <span>03</span>
                <div>
                  <strong>Verify Upload</strong>
                  <p>The dashboard checks whether the uploaded media appears in your gallery.</p>
                </div>
              </div>

              <div className="upload-info-note">
                Upload verification depends on your API successfully saving files and returning them through the gallery endpoint.
              </div>

            </aside>

          </div>

        </section>
      )}

      {/* ================= SETTINGS ================= */}

      {activeTab === "settings" && (
        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>Dashboard Settings</h2>
              <p>Media management information.</p>
            </div>
          </div>

          <div className="settings-card">

            <div className="settings-row">
              <div>
                <strong>Storage Connection</strong>
                <p>Gallery media is loaded through your configured API.</p>
              </div>
              <span className="settings-status">API Configured</span>
            </div>

            <div className="settings-row">
              <div>
                <strong>Total Media</strong>
                <p>Images and videos currently returned by the gallery API.</p>
              </div>
              <strong>{items.length}</strong>
            </div>

            <div className="settings-row">
              <div>
                <strong>Gallery Refresh</strong>
                <p>Reload media from the server.</p>
              </div>
              <button
                className="secondary-btn"
                onClick={() => fetchItems()}
                disabled={loading}
              >
                Refresh
              </button>
            </div>

          </div>

        </section>
      )}

    </main>
  );
}