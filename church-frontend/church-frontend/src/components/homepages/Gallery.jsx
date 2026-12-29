
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCamera,
  FaImage,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const API_URL = "http://localhost:8080/api/gallery";
const IMAGE_BASE_URL = "http://localhost:8080";

const CATEGORIES = [
  "All",
  "Masses",
  "Youth",
  "Community",
  "Events",
];

const NAVY = "#102B50";
const GOLD = "#C49A45";

function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  // Fetch public gallery images
  useEffect(() => {
    const loadGallery = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(API_URL);

        setImages(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (err) {
        console.error("Gallery loading error:", err);
        setError("We couldn't load the gallery at the moment.");
      } finally {
        setLoading(false);
      }
    };

    loadGallery();
  }, []);

  // Prepare image URL
  const getImageUrl = (url) => {
    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }

    return `${IMAGE_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  // Filter images
  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return images;

    return images.filter(
      (image) =>
        image.category?.toLowerCase() ===
        activeCategory.toLowerCase()
    );
  }, [images, activeCategory]);

  const openImage = (image) => {
    setSelectedImage(image);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const showNextImage = () => {
    if (!selectedImage || filteredImages.length === 0) return;

    const currentIndex = filteredImages.findIndex(
      (image) => image.id === selectedImage.id
    );

    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const showPreviousImage = () => {
    if (!selectedImage || filteredImages.length === 0) return;

    const currentIndex = filteredImages.findIndex(
      (image) => image.id === selectedImage.id
    );

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  return (
    <div className="public-gallery">

      {/* HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay" />

        <motion.div
          className="gallery-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="gallery-icon">
            <FaCamera />
          </div>

          <span className="gallery-eyebrow">
            OUR MEMORIES
          </span>

          <h1>
            Moments That <span>Bring Us Together</span>
          </h1>

          <p>
            Celebrating our faith, fellowship and community
            through the moments we share.
          </p>

          <div className="gallery-hero-line" />
        </motion.div>
      </section>

      {/* GALLERY CONTENT */}
      <section className="gallery-section">

        <div className="gallery-heading">
          <div>
            <span className="section-eyebrow">
              CAPTURED MOMENTS
            </span>

            <h2>Our Photo Gallery</h2>

            <p>
              A collection of memories from across our
              Archdiocese and Guild community.
            </p>
          </div>

          <div className="gallery-count">
            <FaImage />
            <span>{filteredImages.length} Photos</span>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="gallery-filters">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="gallery-status">
            <div className="gallery-spinner" />
            <p>Gathering our memories...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="gallery-status">
            <FaImage className="status-icon" />
            <h4>Gallery unavailable</h4>
            <p>{error}</p>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && filteredImages.length === 0 && (
          <div className="gallery-status">
            <FaCamera className="status-icon" />
            <h4>No photos yet</h4>
            <p>
              New memories will appear here as photos are added.
            </p>
          </div>
        )}

        {/* PHOTOS */}
        {!loading && !error && filteredImages.length > 0 && (
          <motion.div layout className="gallery-grid">
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.button
                  layout
                  key={image.id || image.fileUrl || image.imageUrl || index}
                  className="gallery-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => openImage(image)}
                  aria-label={`View ${image.title || "gallery photo"}`}
                >
                  <img
                    src={getImageUrl(image.fileUrl || image.imageUrl || image.url)}
                    alt={image.title || "Guild memory"}
                    loading="lazy"
                  />

                  <div className="gallery-item-overlay">
                    <div>
                      <span className="gallery-item-category">
                        {image.category || "Guild Memories"}
                      </span>

                      <h3>
                        {image.title || "A special moment"}
                      </h3>

                      {image.description && (
                        <p>{image.description}</p>
                      )}
                    </div>

                    <span className="gallery-view-icon">
                      <FaCamera />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
          >
            <button
              className="lightbox-close"
              onClick={closeImage}
              aria-label="Close image"
            >
              <FaTimes />
            </button>

            {filteredImages.length > 1 && (
              <>
                <button
                  className="lightbox-arrow previous"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPreviousImage();
                  }}
                  aria-label="Previous image"
                >
                  <FaChevronLeft />
                </button>

                <button
                  className="lightbox-arrow next"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNextImage();
                  }}
                  aria-label="Next image"
                >
                  <FaChevronRight />
                </button>
              </>
            )}

            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={getImageUrl(
                  selectedImage.fileUrl || selectedImage.imageUrl || selectedImage.url
                )}
                alt={selectedImage.title || "Guild memory"}
              />

              <div className="lightbox-caption">
                <span>{selectedImage.category}</span>
                <h3>{selectedImage.title}</h3>
                {selectedImage.description && (
                  <p>{selectedImage.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STYLES */}
      <style>{`
        .public-gallery {
          background: #f7f8fb;
          min-height: 100vh;
          color: #172b45;
        }

        .gallery-hero {
          min-height: 390px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 75px 20px;
          color: white;
          overflow: hidden;
          background:
            linear-gradient(120deg, rgba(16,43,80,.96), rgba(16,43,80,.75)),
            url("https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1800&q=85")
            center/cover;
        }

        .gallery-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(16,43,80,.25),
            rgba(196,154,69,.17)
          );
        }

        .gallery-hero-content {
          position: relative;
          z-index: 1;
          max-width: 760px;
        }

        .gallery-icon {
          width: 62px;
          height: 62px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: rgba(255,255,255,.14);
          border: 1px solid rgba(255,255,255,.25);
          font-size: 25px;
        }

        .gallery-eyebrow,
        .section-eyebrow {
          display: inline-block;
          color: ${GOLD};
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 14px;
        }

        .gallery-hero h1 {
          font-size: clamp(2.2rem, 5vw, 3.7rem);
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 18px;
        }

        .gallery-hero h1 span {
          color: #e3c17e;
        }

        .gallery-hero p {
          max-width: 570px;
          margin: auto;
          color: rgba(255,255,255,.85);
          line-height: 1.8;
          font-size: 16px;
        }

        .gallery-hero-line {
          width: 65px;
          height: 3px;
          background: ${GOLD};
          margin: 25px auto 0;
          border-radius: 5px;
        }

        .gallery-section {
          max-width: 1250px;
          margin: auto;
          padding: 65px 22px 85px;
        }

        .gallery-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 30px;
        }

        .gallery-heading h2 {
          color: ${NAVY};
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 800;
          margin-bottom: 10px;
        }

        .gallery-heading p {
          color: #718096;
          margin: 0;
          line-height: 1.7;
        }

        .gallery-count {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 17px;
          border-radius: 30px;
          color: ${NAVY};
          background: white;
          box-shadow: 0 3px 15px rgba(15,23,42,.05);
          font-weight: 700;
          font-size: 13px;
        }

        .gallery-count svg {
          color: ${GOLD};
        }

        .gallery-filters {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 35px;
        }

        .gallery-filter {
          border: 1px solid #e3e8ef;
          background: white;
          color: #64748b;
          border-radius: 30px;
          padding: 10px 21px;
          font-size: 13px;
          font-weight: 700;
          transition: all .25s ease;
        }

        .gallery-filter:hover {
          border-color: ${GOLD};
          color: ${NAVY};
        }

        .gallery-filter.active {
          background: ${NAVY};
          border-color: ${NAVY};
          color: white;
          box-shadow: 0 5px 15px rgba(16,43,80,.18);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .gallery-item {
          position: relative;
          display: block;
          width: 100%;
          height: 310px;
          overflow: hidden;
          border: none;
          padding: 0;
          border-radius: 17px;
          background: #e2e8f0;
          text-align: left;
          box-shadow: 0 5px 22px rgba(15,23,42,.07);
          cursor: pointer;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .gallery-item:hover img {
          transform: scale(1.08);
        }

        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 10px;
          padding: 22px;
          color: white;
          background: linear-gradient(
            transparent 25%,
            rgba(8,22,42,.85) 100%
          );
          opacity: .95;
          transition: opacity .3s ease;
        }

        .gallery-item:hover .gallery-item-overlay {
          opacity: 1;
        }

        .gallery-item-category {
          display: inline-block;
          background: ${GOLD};
          padding: 5px 11px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .7px;
          margin-bottom: 10px;
        }

        .gallery-item-overlay h3 {
          font-size: 18px;
          font-weight: 800;
          margin: 0 0 5px;
        }

        .gallery-item-overlay p {
          font-size: 12px;
          color: rgba(255,255,255,.8);
          margin: 0;
          line-height: 1.5;
        }

        .gallery-view-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 50%;
          background: rgba(255,255,255,.2);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,.5);
        }

        .gallery-status {
          text-align: center;
          padding: 75px 20px;
          background: white;
          border-radius: 18px;
          color: #64748b;
        }

        .gallery-status .status-icon {
          font-size: 42px;
          color: ${GOLD};
          margin-bottom: 18px;
        }

        .gallery-status h4 {
          color: ${NAVY};
          font-weight: 800;
        }

        .gallery-spinner {
          width: 38px;
          height: 38px;
          border: 4px solid #e2e8f0;
          border-top-color: ${GOLD};
          border-radius: 50%;
          animation: gallery-spin .8s linear infinite;
          margin: 0 auto 16px;
        }

        @keyframes gallery-spin {
          to { transform: rotate(360deg); }
        }

        .gallery-lightbox {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(5,13,27,.94);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 65px 20px 25px;
        }

        .lightbox-content {
          max-width: 950px;
          width: 100%;
          max-height: 100%;
          text-align: center;
        }

        .lightbox-content img {
          max-width: 100%;
          max-height: 70vh;
          object-fit: contain;
          border-radius: 10px;
        }

        .lightbox-caption {
          color: white;
          padding: 18px 10px 0;
        }

        .lightbox-caption span {
          color: #e3c17e;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .lightbox-caption h3 {
          font-weight: 800;
          margin: 8px 0;
        }

        .lightbox-caption p {
          color: #cbd5e1;
          margin: 0;
        }

        .lightbox-close,
        .lightbox-arrow {
          position: absolute;
          border: none;
          color: white;
          background: rgba(255,255,255,.13);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background .2s ease;
        }

        .lightbox-close:hover,
        .lightbox-arrow:hover {
          background: ${GOLD};
        }

        .lightbox-close {
          top: 22px;
          right: 25px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          font-size: 18px;
        }

        .lightbox-arrow {
          top: 50%;
          transform: translateY(-50%);
          width: 45px;
          height: 45px;
          border-radius: 50%;
          font-size: 17px;
        }

        .lightbox-arrow.previous {
          left: 22px;
        }

        .lightbox-arrow.next {
          right: 22px;
        }

        @media (max-width: 900px) {
          .gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 576px) {
          .gallery-hero {
            min-height: 340px;
            padding: 60px 18px;
          }

          .gallery-section {
            padding: 45px 16px 60px;
          }

          .gallery-grid {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .gallery-item {
            height: 290px;
          }

          .gallery-filters {
            gap: 7px;
          }

          .gallery-filter {
            padding: 9px 15px;
          }

          .lightbox-arrow.previous {
            left: 8px;
          }

          .lightbox-arrow.next {
            right: 8px;
          }
        }
      `}</style>
    </div>
  );
}

export default Gallery;
