
import { motion } from "framer-motion";

import guildImage from "../assets/guild.jpeg";
import leadersImage from "../assets/leaders.jpg";
import serversImage from "../assets/servers.jpg";
import choirImage from "../assets/choir.jpg";

function Hero() {
  const navy = "#102B50";
  const gold = "#C49A45";

  // Smooth text animation
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Smooth image entrance
  const imageVariants = {
    hidden: {
      opacity: 0,
      y: 15,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const images = [
    {
      src: guildImage,
      alt: "Agnes and Alois Guild members",
      style: {
        left: "5%",
        top: "8%",
        width: "70%",
        height: "76%",
        zIndex: 1,
      },
    },
    {
      src: leadersImage,
      alt: "Guild leadership",
      style: {
        right: "0%",
        top: "0%",
        width: "42%",
        height: "42%",
        zIndex: 2,
      },
    },
    {
      src: serversImage,
      alt: "Church altar servers",
      style: {
        right: "0%",
        bottom: "2%",
        width: "45%",
        height: "43%",
        zIndex: 3,
      },
    },
    {
      src: choirImage,
      alt: "Agnes and Alois Guild gathering",
      style: {
        left: "0%",
        bottom: "0%",
        width: "46%",
        height: "36%",
        zIndex: 2,
      },
    },
  ];

  return (
    <section
      className="bg-light overflow-hidden"
      style={{
        minHeight: "85vh",
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center g-5">

          {/* LEFT SIDE - PHOTO COLLAGE */}

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.div
              className="position-relative mx-auto"
              style={{
                width: "100%",
                maxWidth: "620px",
                height: "570px",
              }}
              initial={{ y: 0 }}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >

              {/* Decorative gold circle */}

              <div
                className="position-absolute rounded-circle"
                style={{
                  width: "120px",
                  height: "120px",
                  backgroundColor: gold,
                  opacity: 0.16,
                  top: 0,
                  left: 0,
                  zIndex: 0,
                }}
              />

              {/* PHOTOGRAPHS */}

              {images.map((image, index) => (
                <motion.div
                  key={image.alt}
                  className="position-absolute overflow-hidden rounded-4 border border-4 border-white shadow-lg"
                  style={image.style}
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{
                    ...imageVariants.visible.transition,
                    delay: 0.15 + index * 0.12,
                  }}
                  whileHover={{
                    scale: 1.025,
                    transition: {
                      duration: 0.4,
                      ease: "easeOut",
                    },
                  }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-100 h-100"
                    style={{
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </motion.div>
              ))}

              {/* IDENTITY LABEL */}

              <motion.div
                className="position-absolute bg-white shadow rounded-3 px-3 py-3"
                style={{
                  right: "3%",
                  bottom: 0,
                  zIndex: 4,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span
                  className="fw-bold small"
                  style={{
                    color: navy,
                    letterSpacing: "1px",
                  }}
                >
                  FAITH • SERVICE • UNITY
                </span>
              </motion.div>

            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - HERO INTRODUCTION */}

          <div className="col-lg-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >

              {/* SECTION LABEL */}

              <motion.div
                variants={itemVariants}
                className="d-flex align-items-center gap-3 mb-4"
              >
                <span
                  style={{
                    width: "45px",
                    height: "3px",
                    backgroundColor: gold,
                  }}
                />

                <span
                  className="fw-bold small text-uppercase"
                  style={{
                    color: navy,
                    letterSpacing: "3px",
                  }}
                >
                  Archdiocese of Harare
                </span>
              </motion.div>

              {/* MAIN HEADING */}

              <motion.h1
                variants={itemVariants}
                className="display-3 fw-bold mb-3"
                style={{
                  color: navy,
                  lineHeight: 1.1,
                }}
              >
                Agnes &amp; Alois

                <span
                  className="d-block"
                  style={{
                    color: gold,
                  }}
                >
                  Youth Guild
                </span>
              </motion.h1>

              {/* TAGLINE */}

              <motion.p
                variants={itemVariants}
                className="fs-5 fw-semibold mb-3"
                style={{
                  color: navy,
                }}
              >
                Rooted in faith. United in service.
                Inspired by love.
              </motion.p>

              {/* DESCRIPTION */}

              <motion.p
                variants={itemVariants}
                className="text-secondary mb-4"
                style={{
                  lineHeight: 1.9,
                  maxWidth: "520px",
                }}
              >
                Bringing young people together to grow
                spiritually, serve our communities and build
                a stronger Church. Together, we celebrate
                our history while shaping the future of our guild.
              </motion.p>

              {/* ACTION BUTTONS */}

              <motion.div
                variants={itemVariants}
                className="d-flex flex-wrap gap-3 mb-5"
              >
                <a
                  href="#about"
                  className="btn btn-lg text-white px-4 py-3 rounded-3 fw-semibold"
                  style={{
                    backgroundColor: navy,
                    border: "none",
                  }}
                >
                  Discover Our Story →
                </a>

                <a
                  href="#events"
                  className="btn btn-lg px-4 py-3 rounded-3 fw-semibold"
                  style={{
                    color: navy,
                    border: `2px solid ${gold}`,
                    backgroundColor: "transparent",
                  }}
                >
                  Explore Events
                </a>
              </motion.div>

              {/* GUILD VALUES */}

              <motion.div
                variants={itemVariants}
                className="row g-3 border-top pt-4"
              >
                <div className="col-4">
                  <h6
                    className="fw-bold mb-1"
                    style={{ color: navy }}
                  >
                    FAITH
                  </h6>

                  <small className="text-secondary">
                    Growing spiritually
                  </small>
                </div>

                <div className="col-4">
                  <h6
                    className="fw-bold mb-1"
                    style={{ color: navy }}
                  >
                    SERVICE
                  </h6>

                  <small className="text-secondary">
                    Serving others
                  </small>
                </div>

                <div className="col-4">
                  <h6
                    className="fw-bold mb-1"
                    style={{ color: navy }}
                  >
                    UNITY
                  </h6>

                  <small className="text-secondary">
                    Stronger together
                  </small>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
