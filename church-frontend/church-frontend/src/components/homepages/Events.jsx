import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Button,
  Badge,
  Spinner,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaArrowRight,
  FaStar,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

const API_URL = "http://localhost:8080/api/events/archdiocese";

const NAVY = "#102B50";
const GOLD = "#C49A45";

const Events = () => {
  const [filter, setFilter] = useState("All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const categories = [
    "All",
    "Masses",
    "Pilgrimages",
    "Youth",
    "Conferences",
    "Workshops",
  ];

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchEvents = async () => {
      try {
        const response = await axios.get(API_URL);
        setEvents(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error loading events:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents =
    filter === "All"
      ? events
      : events.filter(
          (event) => event.category === filter
        );

  const featuredEvent =
    filteredEvents.find((event) => event.featured) ||
    filteredEvents[0];

  const upcomingEvents = filteredEvents
    .filter((event) => event.id !== featuredEvent?.id)
    .slice(0, 3);

  const remainingEvents = filteredEvents
    .filter((event) => event.id !== featuredEvent?.id)
    .slice(3);

  const imageFor = (event) => {
    const imageUrl = event?.imageUrl || event?.image;
    if (!imageUrl) return null;
    if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
    return `http://localhost:8080${imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`}`;
  };

  if (loading) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center"
        style={{ minHeight: "60vh" }}
      >
        <Spinner animation="border" style={{ color: GOLD }} />
        <p className="mt-3 fw-semibold" style={{ color: NAVY }}>
          Loading upcoming events...
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >

      {/* ================= HERO SECTION ================= */}

      <section
        className="text-white position-relative overflow-hidden"
        style={{
          background: `linear-gradient(115deg, ${NAVY} 0%, #183F69 65%, #254E78 100%)`,
        }}
      >
        <Container className="py-5">
          <Row className="align-items-center py-lg-5">
            <Col lg={8}>
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge
                  className="px-3 py-2 mb-3"
                  style={{
                    backgroundColor: GOLD,
                    color: NAVY,
                    letterSpacing: "1px",
                  }}
                >
                  <FaCalendarAlt className="me-2" />
                  AGNES & ALOIS GUILD
                </Badge>

                <h1
                  className="display-3 fw-bold mb-3"
                  style={{ letterSpacing: "-1px" }}
                >
                  Events & <span style={{ color: GOLD }}>Activities</span>
                </h1>

                <p
                  className="lead mb-4"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    maxWidth: "650px",
                    lineHeight: 1.8,
                  }}
                >
                  Discover upcoming celebrations, spiritual
                  gatherings and activities across the
                  Archdiocese of Harare.
                </p>

                <div className="d-flex flex-wrap gap-3">
                  <Button
                    href="#upcoming-events"
                    className="px-4 py-3 fw-bold border-0"
                    style={{
                      backgroundColor: GOLD,
                      color: NAVY,
                    }}
                  >
                    Explore Events
                    <FaArrowRight className="ms-2" />
                  </Button>

                  <Button
                    as={Link}
                    to="/contact"
                    variant="outline-light"
                    className="px-4 py-3 fw-semibold"
                  >
                    Submit an Event
                  </Button>
                </div>
              </motion.div>
            </Col>

            <Col
              lg={4}
              className="text-center mt-5 mt-lg-0"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <FaCalendarAlt
                  style={{
                    fontSize: "150px",
                    color: "rgba(255,255,255,0.12)",
                  }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= EVENT FILTERS ================= */}

      <section
        className="py-4 bg-white shadow-sm"
        id="upcoming-events"
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={3} className="mb-3 mb-lg-0">
              <h6
                className="fw-bold mb-0"
                style={{ color: NAVY }}
              >
                EXPLORE BY CATEGORY
              </h6>
              <small className="text-muted">
                Find events that interest you
              </small>
            </Col>

            <Col lg={9}>
              <div className="d-flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    size="sm"
                    onClick={() => setFilter(category)}
                    style={{
                      borderRadius: "30px",
                      padding: "9px 20px",
                      fontWeight: 600,
                      backgroundColor:
                        filter === category ? NAVY : "white",
                      color:
                        filter === category ? "white" : NAVY,
                      border: `1px solid ${NAVY}`,
                      transition: "0.3s",
                    }}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= FEATURED + UPCOMING ================= */}

      <section
        className="py-5"
        style={{ backgroundColor: "#F6F8FB" }}
      >
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5"
          >
            <span
              className="fw-bold text-uppercase"
              style={{
                color: GOLD,
                letterSpacing: "2px",
                fontSize: "13px",
              }}
            >
              Mark Your Calendar
            </span>

            <h2
              className="fw-bold mt-2"
              style={{ color: NAVY }}
            >
              What's Happening?
            </h2>

            <p className="text-muted">
              Be part of the moments that bring our guild together.
            </p>
          </motion.div>

          {error ? (
            <div className="text-center py-5">
              <h4 style={{ color: NAVY }}>
                Unable to load events
              </h4>
              <p className="text-muted">
                Please check your connection and try again.
              </p>
              <Button
                style={{ backgroundColor: NAVY }}
                onClick={() => window.location.reload()}
              >
                Try Again
              </Button>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4">
              <FaCalendarAlt
                style={{ fontSize: "55px", color: GOLD }}
              />
              <h4 className="mt-3 fw-bold" style={{ color: NAVY }}>
                No Events Available
              </h4>
              <p className="text-muted">
                There are currently no events in this category.
              </p>
            </div>
          ) : (
            <Row className="g-4">

              {/* FEATURED EVENT - LEFT */}

              <Col lg={7}>
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="h-100"
                >
                  <div
                    className="bg-white h-100 overflow-hidden shadow-sm"
                    style={{ borderRadius: "18px" }}
                  >
                    <div
                      className="position-relative overflow-hidden"
                      style={{
                        height: "340px",
                        background: imageFor(featuredEvent)
                          ? `url("${imageFor(featuredEvent)}") center/cover`
                          : `linear-gradient(135deg, ${NAVY}, #315C83)`,
                      }}
                    >
                      {!imageFor(featuredEvent) && (
                        <div className="h-100 d-flex align-items-center justify-content-center">
                          <FaCalendarAlt
                            style={{
                              fontSize: "100px",
                              color: "rgba(255,255,255,0.2)",
                            }}
                          />
                        </div>
                      )}

                      <div
                        className="position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill fw-bold"
                        style={{
                          backgroundColor: GOLD,
                          color: NAVY,
                          fontSize: "12px",
                        }}
                      >
                        <FaStar className="me-2" />
                        FEATURED EVENT
                      </div>

                      <div
                        className="position-absolute bottom-0 start-0 w-100 p-4"
                        style={{
                          background:
                            "linear-gradient(transparent, rgba(0,0,0,0.75))",
                        }}
                      >
                        <Badge
                          style={{
                            backgroundColor: GOLD,
                            color: NAVY,
                          }}
                        >
                          {featuredEvent.category || "General"}
                        </Badge>

                        <h3 className="text-white fw-bold mt-2 mb-0">
                          {featuredEvent.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-4 p-lg-5">
                      <div className="d-flex flex-wrap gap-4 mb-3">
                        <span className="small text-muted">
                          <FaCalendarAlt
                            style={{ color: GOLD }}
                            className="me-2"
                          />
                          {featuredEvent.eventDate}
                        </span>

                        <span className="small text-muted">
                          <FaClock
                            style={{ color: GOLD }}
                            className="me-2"
                          />
                          {featuredEvent.time || "Time TBA"}
                        </span>
                      </div>

                      <div className="small text-muted mb-3">
                        <FaMapMarkerAlt
                          style={{ color: GOLD }}
                          className="me-2"
                        />
                        {featuredEvent.location || "Location TBA"}
                      </div>

                      <p
                        className="text-muted"
                        style={{ lineHeight: 1.8 }}
                      >
                        {featuredEvent.description ||
                          "Join us for this special guild event. Come together in faith, fellowship and service."}
                      </p>

                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mt-4">
                        <span
                          className="fw-bold small"
                          style={{ color: NAVY }}
                        >
                          BE PART OF THE EXPERIENCE
                        </span>

                        <Button
                          as={Link}
                          to="/contact"
                          className="border-0 px-4 py-2 fw-bold"
                          style={{
                            backgroundColor: NAVY,
                            color: "white",
                          }}
                        >
                          Enquire Now
                          <FaArrowRight className="ms-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Col>

              {/* UPCOMING EVENTS - RIGHT */}

              <Col lg={5}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4
                    className="fw-bold mb-0"
                    style={{ color: NAVY }}
                  >
                    Upcoming Events
                  </h4>

                  <span
                    className="small fw-semibold"
                    style={{ color: GOLD }}
                  >
                    {filteredEvents.length} EVENTS
                  </span>
                </div>

                {upcomingEvents.length > 0 ? (
                  <div className="d-flex flex-column gap-3">
                    {upcomingEvents.map((event) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-3 shadow-sm"
                        style={{
                          borderRadius: "14px",
                          borderLeft: `4px solid ${GOLD}`,
                        }}
                      >
                        <div className="d-flex gap-3 align-items-center">

                          <div
                            className="text-center d-flex flex-column justify-content-center flex-shrink-0"
                            style={{
                              width: "75px",
                              minHeight: "85px",
                              backgroundColor: "#F0F3F7",
                              borderRadius: "10px",
                              color: NAVY,
                            }}
                          >
                            <FaCalendarAlt
                              style={{
                                color: GOLD,
                                fontSize: "19px",
                                margin: "0 auto 7px",
                              }}
                            />
                            <small className="fw-bold">
                              {event.eventDate || "TBA"}
                            </small>
                          </div>

                          <div className="flex-grow-1">
                            <Badge
                              className="mb-2"
                              style={{
                                backgroundColor: "#E9EEF5",
                                color: NAVY,
                              }}
                            >
                              {event.category || "General"}
                            </Badge>

                            <h6
                              className="fw-bold mb-2"
                              style={{ color: NAVY }}
                            >
                              {event.title}
                            </h6>

                            <div className="small text-muted mb-1">
                              <FaClock
                                style={{ color: GOLD }}
                                className="me-2"
                              />
                              {event.time || "Time TBA"}
                            </div>

                            <div className="small text-muted">
                              <FaMapMarkerAlt
                                style={{ color: GOLD }}
                                className="me-2"
                              />
                              {event.location || "Location TBA"}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white p-4 rounded-4 text-center">
                    <p className="text-muted mb-0">
                      No other upcoming events available.
                    </p>
                  </div>
                )}

                <div
                  className="mt-4 p-4 text-white"
                  style={{
                    backgroundColor: NAVY,
                    borderRadius: "14px",
                  }}
                >
                  <h5 className="fw-bold">
                    Don't Miss Out!
                  </h5>

                  <p className="small mb-3 text-white-50">
                    Stay connected with the latest activities
                    happening across our guild.
                  </p>

                  <Link
                    to="/contact"
                    className="text-decoration-none fw-bold"
                    style={{ color: GOLD }}
                  >
                    Get Involved
                    <FaArrowRight className="ms-2" />
                  </Link>
                </div>
              </Col>
            </Row>
          )}
        </Container>
      </section>

      {/* ================= MORE EVENTS ================= */}

      {remainingEvents.length > 0 && (
        <section className="py-5 bg-white">
          <Container>
            <div className="mb-4">
              <span
                className="fw-bold small text-uppercase"
                style={{
                  color: GOLD,
                  letterSpacing: "2px",
                }}
              >
                More Activities
              </span>

              <h2
                className="fw-bold mt-2"
                style={{ color: NAVY }}
              >
                More From Our Community
              </h2>
            </div>

            <Row className="g-4">
              {remainingEvents.map((event, index) => (
                <Col lg={4} md={6} key={event.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="h-100"
                  >
                    <div
                      className="h-100 overflow-hidden"
                      style={{
                        border: "1px solid #E8ECF1",
                        borderRadius: "14px",
                      }}
                    >
                      <div
                        style={{
                          height: "170px",
                          background: imageFor(event)
                            ? `url("${imageFor(event)}") center/cover`
                            : `linear-gradient(135deg, ${NAVY}, #315C83)`,
                        }}
                        className="d-flex align-items-center justify-content-center"
                      >
                        {!imageFor(event) && (
                          <FaCalendarAlt
                            style={{
                              color: "rgba(255,255,255,0.25)",
                              fontSize: "55px",
                            }}
                          />
                        )}
                      </div>

                      <div className="p-4">
                        <Badge
                          style={{
                            backgroundColor: "#EDF1F6",
                            color: NAVY,
                          }}
                        >
                          {event.category || "General"}
                        </Badge>

                        <h5
                          className="fw-bold mt-3"
                          style={{ color: NAVY }}
                        >
                          {event.title}
                        </h5>

                        <p className="small text-muted">
                          <FaCalendarAlt
                            className="me-2"
                            style={{ color: GOLD }}
                          />
                          {event.eventDate}
                        </p>

                        <p className="small text-muted mb-0">
                          <FaMapMarkerAlt
                            className="me-2"
                            style={{ color: GOLD }}
                          />
                          {event.location || "Location TBA"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      )}

      {/* ================= SUBMIT EVENT CTA ================= */}

      <section
        className="py-5 text-white"
        style={{
          background: `linear-gradient(120deg, ${NAVY}, #1E4168)`,
        }}
      >
        <Container className="py-3">
          <Row className="align-items-center text-center text-lg-start">
            <Col lg={8}>
              <h2 className="fw-bold">
                Have an Event to Share?
              </h2>

              <p className="text-white-50 mb-0">
                Help us keep the Archdiocese connected.
                Share your parish, deanery or guild activities
                with the wider community.
              </p>
            </Col>

            <Col lg={4} className="text-lg-end mt-4 mt-lg-0">
              <Button
                as={Link}
                to="/contact"
                className="px-4 py-3 fw-bold border-0"
                style={{
                  backgroundColor: GOLD,
                  color: NAVY,
                }}
              >
                Submit Your Event
                <FaExternalLinkAlt className="ms-2" />
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

    </motion.div>
  );
};

export default Events;
