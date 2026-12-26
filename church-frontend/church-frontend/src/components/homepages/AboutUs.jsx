
import { useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
} from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  FaCross,
  FaHeart,
  FaHandsHelping,
  FaBible,
  FaPrayingHands,
  FaUsers,
  FaArrowRight,
  FaBullseye,
  FaStar,
  FaCalendarAlt,
  FaUserFriends,
  FaChurch,
  FaUserTie,
  FaBook,
  FaMoneyBillWave,
  FaClipboardList,
} from "react-icons/fa";

// =====================================
// IMAGES
// =====================================

import heroImg from "../../assets/about/hero.png";
import soulsImg from "../../assets/about/souls.png";
import mbareImg from "../../assets/about/mbare.png";

import agnesImg from "../../assets/about/agnes.png";
import aloisImg from "../../assets/about/alois.png";

import sachigaroImg from "../../assets/about/sachigaro.jpeg";
import secretaryImg from "../../assets/about/secretary.jpeg";
import treasurerImg from "../../assets/about/treasurer.jpeg";
import organiserImg from "../../assets/about/organiser.jpeg";
import financialSecretaryImg from "../../assets/about/financial secretary.jpeg";

// =====================================
// BRAND COLOURS
// =====================================

const NAVY = "#102B50";
const BLUE = "#174A80";
const GOLD = "#C49A45";
const LIGHT = "#F4F7FB";
const MUTED = "#68778A";

// =====================================
// REUSABLE SECTION HEADING
// =====================================

const SectionHeading = ({
  eyebrow,
  title,
  description,
  light = false,
}) => (
  <div className="text-center mb-4">
    <div
      className="text-uppercase fw-bold mb-2"
      style={{
        color: light ? "#E7C77D" : GOLD,
        fontSize: "0.68rem",
        letterSpacing: "1.5px",
      }}
    >
      {eyebrow}
    </div>

    <h2
      className="fw-bold mb-2"
      style={{
        color: light ? "#ffffff" : NAVY,
        fontSize: "clamp(1.35rem, 3vw, 1.9rem)",
      }}
    >
      {title}
    </h2>

    {description && (
      <p
        className="mx-auto mb-0"
        style={{
          color: light ? "rgba(255,255,255,0.7)" : MUTED,
          maxWidth: "650px",
          lineHeight: "1.7",
          fontSize: "0.84rem",
        }}
      >
        {description}
      </p>
    )}
  </div>
);

// =====================================
// REUSABLE LEADERSHIP CARD
// =====================================

const LeaderCard = ({
  leader,
  width = "100%",
  dark = false,
  accent = GOLD,
  large = false,
  background = "#ffffff",
}) => (
  <Card
    className="border-0 shadow-sm h-100"
    style={{
      width: "100%",
      maxWidth: width,
      borderRadius: "15px",
      backgroundColor: dark ? NAVY : background,
      borderTop: `4px solid ${accent}`,
      margin: "0 auto",
    }}
  >
    <Card.Body
      className={`d-flex align-items-center gap-3 ${
        large ? "p-3" : "p-2"
      }`}
    >
      <div
        className="rounded-circle overflow-hidden d-flex align-items-center justify-content-center flex-shrink-0"
        style={{
          width: large ? "68px" : "54px",
          height: large ? "68px" : "54px",
          backgroundColor: dark ? "#ffffff" : "#EEF3F9",
          color: accent,
          fontSize: large ? "25px" : "20px",
          border: `3px solid ${dark ? "#ffffff" : "#F1F3F5"}`,
        }}
      >
        {leader.img ? (
          <img
            src={leader.img}
            alt={leader.name}
            className="w-100 h-100"
            style={{
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        ) : (
          leader.icon
        )}
      </div>

      <div className="flex-grow-1">
        <h5
          className="fw-bold mb-1"
          style={{
            color: dark ? "#ffffff" : NAVY,
            fontSize: large ? "0.92rem" : "0.84rem",
          }}
        >
          {leader.name}
        </h5>

        <div
          className="text-uppercase fw-bold"
          style={{
            color: dark ? "#E7C77D" : accent,
            fontSize: "0.65rem",
            letterSpacing: "0.8px",
          }}
        >
          {leader.role}
        </div>
      </div>
    </Card.Body>
  </Card>
);

// =====================================
// MAIN COMPONENT
// =====================================

function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // =====================================
  // STATISTICS
  // =====================================

  const stats = [
    { number: "1954", label: "Year Founded" },
    { number: "3", label: "Age Groups" },
    { number: "10", label: "Core Values" },
    { number: "2", label: "Patron Saints" },
  ];

  // =====================================
  // HISTORY
  // =====================================

  const timeline = [
    {
      year: "1954",
      title: "The Beginning",
      description:
        "Founded by Baba Alois Nyanhete at St Peters, Mbare, with help from Baba Henry Swift. Started with boys as Mass servers.",
    },
    {
      year: "1950s–60s",
      title: "The Guild Spreads",
      description:
        "Spread to Mabvuku, Mufakose, Mtoko, Musami, Makumbi, Old & New Highfield, Glen Norah and Zengeza.",
    },
    {
      year: "1984",
      title: "Remembering Our Founder",
      description:
        "Passing of founder Baba Alois Nyanhete on 10 March.",
    },
    {
      year: "Today",
      title: "A Continuing Journey",
      description:
        "Active in the Archdiocese of Harare and other dioceses, forming boys and girls in holiness.",
    },
  ];

  // =====================================
  // CORE VALUES
  // =====================================

  const values = [
    { icon: <FaPrayingHands />, title: "Runamato", meaning: "Prayer" },
    { icon: <FaBible />, title: "Kuteerera", meaning: "Obedience" },
    { icon: <FaCross />, title: "Utsvene", meaning: "Holiness" },
    { icon: <FaStar />, title: "Kutsunga", meaning: "Commitment" },
    { icon: <FaHeart />, title: "Rudo", meaning: "Love" },
    { icon: <FaHandsHelping />, title: "Kuzvinipisa", meaning: "Humility" },
    { icon: <FaUsers />, title: "Kuzvidzora", meaning: "Self-control" },
    { icon: <FaHeart />, title: "Moyo murefu", meaning: "Patience" },
    { icon: <FaStar />, title: "Rukudzo", meaning: "Respect" },
    { icon: <FaHandsHelping />, title: "Mutsa", meaning: "Grace" },
  ];

  // =====================================
  // MEMBERSHIP STAGES
  // =====================================

  const stages = [
    {
      name: "Mushanyi",
      subtitle: "Visitor",
      description: "4 weeks or more, learns about the Guild.",
    },
    {
      name: "Stage 1",
      subtitle: "Uedzwa hwokutanga",
      description: "9 months of prayer and teaching.",
    },
    {
      name: "Stage 2",
      subtitle: "Uedzwa hwechipiri",
      description:
        "Sacraments, God's law, Church and Guild constitution.",
    },
    {
      name: "Full Member",
      subtitle: "Membership",
      description: "Receives the blessed uniform and medal.",
    },
  ];

  // =====================================
  // AGE GROUPS
  // =====================================

  const ageGroups = [
    {
      name: "Juniors",
      range: "Under 14",
      icon: <FaUserFriends />,
      number: "01",
    },
    {
      name: "Intermediates",
      range: "14–18",
      icon: <FaUsers />,
      number: "02",
    },
    {
      name: "Seniors",
      range: "Over 18",
      icon: <FaUserFriends />,
      number: "03",
    },
  ];

  // =====================================
  // KEY DAYS
  // =====================================

  const keyDays = [
    { date: "21 January", event: "St. Agnes" },
    { date: "21 June", event: "St. Aloysius Gonzaga" },
    { date: "First Sunday of July", event: "Vocations Day" },
    {
      date: "10 March",
      event: "Baba Alois Nyanhete (founder, died 1984)",
    },
  ];

  // =====================================
  // GUILD COLOURS
  // =====================================

  const colours = [
    {
      name: "White",
      meaning: "Baptism and holiness",
      color: "#FFFFFF",
      border: "#D1D5DB",
    },
    {
      name: "Blue",
      meaning: "Commitment",
      color: "#0B5ED7",
      border: "#0B5ED7",
    },
    {
      name: "Green",
      meaning: "Hope",
      color: "#198754",
      border: "#198754",
    },
    {
      name: "Yellow",
      meaning: "Joy in Jesus Christ",
      color: "#F5B800",
      border: "#F5B800",
    },
  ];

  // =====================================
  // LEADERSHIP
  // =====================================

  const spiritualDirector = {
    name: "Baba voZvomweya",
    role: "Spiritual Director",
    icon: <FaChurch />,
  };

  const chairperson = {
    name: "Sachigaro",
    role: "Chairperson",
    img: sachigaroImg,
    icon: <FaUserTie />,
  };

  const viceChairperson = {
    name: "Vice Chairperson",
    role: "Vice Chairperson",
    icon: <FaUserTie />,
  };

  const executives = [
    {
      name: "Samunyori",
      role: "Secretary",
      img: secretaryImg,
      icon: <FaBook />,
    },
    {
      name: "Sahomwe",
      role: "Treasurer",
      img: treasurerImg,
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Financial Secretary",
      role: "Finance",
      img: financialSecretaryImg,
      icon: <FaClipboardList />,
    },
    {
      name: "Organising Secretaries",
      role: "Coordinators",
      img: organiserImg,
      icon: <FaUsers />,
    },
  ];

  const mentors = {
    name: "Vana Sekuru & Vana Tete",
    role: "Mentors and Advisors",
    icon: <FaHandsHelping />,
  };

  // =====================================
  // MAIN PAGE
  // =====================================

  return (
    <div
      style={{
        overflow: "hidden",
        backgroundColor: "#ffffff",
        fontSize: "0.88rem",
        lineHeight: 1.65,
      }}
    >
      {/* HERO */}

      <section
        className="position-relative"
        style={{
          background: `linear-gradient(110deg, ${NAVY} 0%, #163F6B 60%, #24547D 100%)`,
          color: "#ffffff",
        }}
      >
        <Container className="py-4 position-relative">
          <Row className="align-items-center g-4 py-lg-3">
            <Col lg={6}>
              <div className="mb-3">
                <span
                  className="text-uppercase fw-bold"
                  style={{
                    color: "#E7C77D",
                    letterSpacing: "2px",
                    fontSize: "0.68rem",
                  }}
                >
                  Faith • Service • Unity
                </span>
              </div>

              <h1
                className="fw-bold mb-3"
                style={{
                  fontSize: "clamp(1.9rem, 4vw, 3rem)",
                  lineHeight: "1.15",
                }}
              >
                Rooted in Faith.
                <br />
                <span style={{ color: "#E7C77D" }}>
                  United in Service.
                </span>
              </h1>

              <p
                className="mb-3"
                style={{
                  maxWidth: "540px",
                  color: "rgba(255,255,255,0.78)",
                  lineHeight: "1.7",
                  fontSize: "0.84rem",
                }}
              >
                We are the Agnes & Alois Youth Guild, a Catholic
                community bringing together boys and girls to know
                God, grow in holiness and become active members
                of the Church.
              </p>

              <p
                className="fw-semibold mb-3"
                style={{
                  color: "#E7C77D",
                  fontSize: "0.84rem",
                }}
              >
                “Regai vana vadiki vauye kwandiri”
                <br />
                <span className="small text-white-50">
                  Mark 10:13–16
                </span>
              </p>

              <div className="d-flex flex-wrap gap-2">
                <Button
                  as={Link}
                  to="/contact"
                  variant="warning"
                  size="sm"
                  className="fw-bold px-3 py-2"
                  style={{ borderRadius: "7px" }}
                >
                  Join Our Journey <FaArrowRight className="ms-2" />
                </Button>

                <Button
                  href="#our-history"
                  variant="outline-light"
                  size="sm"
                  className="px-3 py-2 fw-semibold"
                  style={{ borderRadius: "7px" }}
                >
                  Discover Our Story
                </Button>
              </div>
            </Col>

            <Col lg={6}>
              <div
                className="position-relative mx-auto"
                style={{
                  maxWidth: "520px",
                  padding: "0 12px 25px 0",
                }}
              >
                <img
                  src={heroImg}
                  alt="Agnes and Alois Youth Guild"
                  className="img-fluid shadow-lg"
                  style={{
                    width: "100%",
                    height: "380px",
                    objectFit: "cover",
                    borderRadius: "15px",
                    border: "4px solid rgba(255,255,255,0.2)",
                  }}
                />

                <div
                  className="position-absolute shadow-lg p-3"
                  style={{
                    bottom: "0",
                    left: "-5px",
                    backgroundColor: "#ffffff",
                    color: NAVY,
                    borderRadius: "10px",
                    maxWidth: "240px",
                  }}
                >
                  <div className="fw-bold mb-1">
                    Our Journey Since 1954
                  </div>
                  <div className="small text-muted">
                    Generations growing in faith and service.
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* STATISTICS */}

      <section
        className="py-3"
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #E9EDF2",
        }}
      >
        <Container>
          <Row className="text-center g-2">
            {stats.map((stat, index) => (
              <Col xs={6} md={3} key={index}>
                <div className="py-2">
                  <div
                    className="fw-bold mb-1"
                    style={{
                      color: NAVY,
                      fontSize: "1.6rem",
                    }}
                  >
                    {stat.number}
                  </div>

                  <div
                    className="text-uppercase fw-semibold"
                    style={{
                      color: MUTED,
                      fontSize: "0.65rem",
                      letterSpacing: "0.8px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* VISION AND MISSION */}

      <section className="py-4">
        <Container className="py-lg-2">
          <SectionHeading
            eyebrow="Who We Are"
            title="A Community Built on Faith"
            description="Our identity is shaped by our Catholic faith, our shared values and our commitment to forming young people in holiness."
          />

          <Row className="g-3 align-items-stretch">
            <Col lg={6}>
              <div
                className="h-100 p-3 p-lg-4"
                style={{
                  backgroundColor: LIGHT,
                  borderRadius: "15px",
                  borderLeft: `4px solid ${GOLD}`,
                }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#E8EEF7",
                    color: NAVY,
                    fontSize: "22px",
                  }}
                >
                  <FaBullseye />
                </div>

                <h3
                  className="fw-bold mb-2"
                  style={{
                    color: NAVY,
                    fontSize: "1.1rem",
                  }}
                >
                  Our Vision
                </h3>

                <p
                  className="mb-0"
                  style={{
                    color: MUTED,
                    lineHeight: "1.7",
                    fontSize: "0.84rem",
                  }}
                >
                  Boys and girls who know God, love and defend
                  holiness, are strong members of the Church and
                  good citizens, who will become good parents and
                  guardians of tomorrow, and enter heaven as
                  saints like Agnes and Alois.
                </p>
              </div>
            </Col>

            <Col lg={6}>
              <div
                className="h-100 p-3 p-lg-4"
                style={{
                  backgroundColor: NAVY,
                  borderRadius: "15px",
                }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    color: "#E7C77D",
                    fontSize: "22px",
                  }}
                >
                  <FaPrayingHands />
                </div>

                <h3
                  className="fw-bold text-white mb-2"
                  style={{ fontSize: "1.1rem" }}
                >
                  Our Mission
                </h3>

                <p
                  className="mb-0"
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    lineHeight: "1.7",
                    fontSize: "0.84rem",
                  }}
                >
                  To gather and help girls and boys who love
                  prayer, who have received Jesus in their lives
                  from childhood, so that they become true
                  worshippers who worship God in spirit and truth.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* HISTORY */}

      <section
        id="our-history"
        className="py-4"
        style={{ backgroundColor: LIGHT }}
      >
        <Container className="py-lg-2">
          <SectionHeading
            eyebrow="Our Story"
            title="A Journey Through Generations"
            description="From its beginnings in Mbare, the Guild has continued its journey of faith and formation."
          />

          <Row className="g-4 align-items-center">
            <Col lg={6}>
              <div className="position-relative ps-4">
                <div
                  className="position-absolute"
                  style={{
                    left: "7px",
                    top: "10px",
                    bottom: "10px",
                    width: "2px",
                    backgroundColor: "#D9C18F",
                  }}
                />

                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className="position-relative mb-3"
                    style={{ paddingLeft: "25px" }}
                  >
                    <div
                      className="position-absolute rounded-circle"
                      style={{
                        width: "14px",
                        height: "14px",
                        backgroundColor: GOLD,
                        border: "3px solid #F4F7FB",
                        left: "-24px",
                        top: "5px",
                        boxSizing: "content-box",
                      }}
                    />

                    <div
                      className="small fw-bold mb-1"
                      style={{
                        color: GOLD,
                        letterSpacing: "0.8px",
                      }}
                    >
                      {item.year}
                    </div>

                    <h4
                      className="fw-bold mb-1"
                      style={{
                        color: NAVY,
                        fontSize: "0.95rem",
                      }}
                    >
                      {item.title}
                    </h4>

                    <p
                      className="mb-0"
                      style={{
                        color: MUTED,
                        lineHeight: "1.7",
                        fontSize: "0.84rem",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Col>

            <Col lg={6}>
              <div className="position-relative">
                <img
                  src={mbareImg}
                  alt="St Peters Mbare - Guild history"
                  className="img-fluid shadow"
                  style={{
                    width: "100%",
                    height: "380px",
                    objectFit: "cover",
                    borderRadius: "15px",
                  }}
                />

                <div
                  className="position-absolute p-3"
                  style={{
                    bottom: "18px",
                    left: "18px",
                    right: "18px",
                    backgroundColor: "rgba(16,43,80,0.92)",
                    color: "#ffffff",
                    borderRadius: "9px",
                  }}
                >
                  <div
                    className="fw-bold"
                    style={{
                      color: "#E7C77D",
                      fontSize: "1rem",
                    }}
                  >
                    1954
                  </div>
                  <div className="small">
                    The beginning of the Agnes & Alois Guild journey.
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* PATRON SAINTS */}

      <section className="py-4">
        <Container className="py-lg-2">
          <SectionHeading
            eyebrow="Our Spiritual Identity"
            title="Our Patron Saints"
            description="St Agnes and St Aloysius Gonzaga are the patron saints whose examples inspire the Guild."
          />

          <Row className="g-3">
            <Col md={6}>
              <Card
                className="border-0 shadow-sm h-100 overflow-hidden"
                style={{ borderRadius: "15px" }}
              >
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    backgroundColor: "#F3F5F8",
                    padding: "20px",
                    height: "290px",
                  }}
                >
                  <img
                    src={agnesImg}
                    alt="St Agnes"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <Card.Body className="p-3 p-lg-4">
                  <div
                    className="text-uppercase fw-bold mb-2"
                    style={{
                      color: GOLD,
                      fontSize: "0.65rem",
                      letterSpacing: "1.5px",
                    }}
                  >
                    Patron Saint
                  </div>

                  <h3
                    className="fw-bold mb-2"
                    style={{
                      color: NAVY,
                      fontSize: "1.1rem",
                    }}
                  >
                    St. Agnes
                  </h3>

                  <p
                    className="mb-0"
                    style={{
                      color: MUTED,
                      lineHeight: "1.7",
                      fontSize: "0.84rem",
                    }}
                  >
                    Virgin and martyr of the early Church.
                    Feast day: <strong>21 January</strong>.
                    A model of purity and courage in faith.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card
                className="border-0 shadow-sm h-100 overflow-hidden"
                style={{ borderRadius: "15px" }}
              >
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    backgroundColor: "#F3F5F8",
                    padding: "20px",
                    height: "290px",
                  }}
                >
                  <img
                    src={aloisImg}
                    alt="St Aloysius Gonzaga"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <Card.Body className="p-3 p-lg-4">
                  <div
                    className="text-uppercase fw-bold mb-2"
                    style={{
                      color: GOLD,
                      fontSize: "0.65rem",
                      letterSpacing: "1.5px",
                    }}
                  >
                    Patron Saint
                  </div>

                  <h3
                    className="fw-bold mb-2"
                    style={{
                      color: NAVY,
                      fontSize: "1.1rem",
                    }}
                  >
                    St. Aloysius Gonzaga
                  </h3>

                  <p
                    className="mb-0"
                    style={{
                      color: MUTED,
                      lineHeight: "1.7",
                      fontSize: "0.84rem",
                    }}
                  >
                    Born 9 March 1568 in Castiglione, Italy.
                    Jesuit. Died 21 June 1591 at age 23 while
                    caring for plague victims. Feast day:
                    <strong> 21 June</strong>.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CORE VALUES */}

      <section
        className="py-4"
        style={{ backgroundColor: LIGHT }}
      >
        <Container className="py-lg-2">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Core Values"
            description="Ten guiding principles that shape our identity and the way we live our faith."
          />

          <Row className="g-2">
            {values.map((value, index) => (
              <Col key={index} xs={12} sm={6} lg={4}>
                <div
                  className="d-flex align-items-center gap-3 p-3 h-100 bg-white shadow-sm"
                  style={{
                    borderRadius: "12px",
                    borderLeft: `4px solid ${GOLD}`,
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "10px",
                      backgroundColor: "#EDF2F8",
                      color: NAVY,
                      fontSize: "19px",
                    }}
                  >
                    {value.icon}
                  </div>

                  <div>
                    <h5
                      className="fw-bold mb-1"
                      style={{
                        color: NAVY,
                        fontSize: "0.84rem",
                      }}
                    >
                      {value.title}
                    </h5>

                    <div
                      className="small"
                      style={{
                        color: MUTED,
                        fontSize: "0.75rem",
                      }}
                    >
                      {value.meaning}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* GUILD COLOURS */}

      <section className="py-4">
        <Container>
          <SectionHeading
            eyebrow="Our Identity"
            title="Guild Colours & Their Meaning"
            description="The colours associated with the Guild carry important meanings."
          />

          <Row className="g-3 justify-content-center">
            {colours.map((colour, index) => (
              <Col xs={6} md={3} key={index}>
                <div className="text-center h-100">
                  <div
                    className="mx-auto mb-2 shadow-sm"
                    style={{
                      width: "65px",
                      height: "65px",
                      borderRadius: "50%",
                      backgroundColor: colour.color,
                      border: `2px solid ${colour.border}`,
                    }}
                  />

                  <h5
                    className="fw-bold mb-1"
                    style={{
                      color: NAVY,
                      fontSize: "0.9rem",
                    }}
                  >
                    {colour.name}
                  </h5>

                  <p
                    className="small mb-0"
                    style={{
                      color: MUTED,
                      fontSize: "0.75rem",
                    }}
                  >
                    {colour.meaning}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* MEMBERSHIP JOURNEY */}

      <section
        className="py-4"
        style={{ backgroundColor: LIGHT }}
      >
        <Container className="py-lg-2">
          <SectionHeading
            eyebrow="Becoming a Member"
            title="Your Membership Journey"
            description="The stages through which members learn about and become part of the Guild."
          />

          <Row className="g-2">
            {stages.map((stage, index) => (
              <Col xs={12} sm={6} lg={3} key={index}>
                <div
                  className="bg-white shadow-sm h-100 p-3"
                  style={{
                    borderRadius: "13px",
                    borderTop: `4px solid ${index === 3 ? GOLD : NAVY}`,
                  }}
                >
                  <div
                    className="fw-bold mb-2"
                    style={{
                      color: GOLD,
                      fontSize: "1.6rem",
                    }}
                  >
                    0{index + 1}
                  </div>

                  <h5
                    className="fw-bold mb-1"
                    style={{
                      color: NAVY,
                      fontSize: "0.9rem",
                    }}
                  >
                    {stage.name}
                  </h5>

                  <div
                    className="small fw-semibold mb-2"
                    style={{
                      color: GOLD,
                      fontSize: "0.75rem",
                    }}
                  >
                    {stage.subtitle}
                  </div>

                  <p
                    className="small mb-0"
                    style={{
                      color: MUTED,
                      lineHeight: "1.7",
                      fontSize: "0.78rem",
                    }}
                  >
                    {stage.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* AGE GROUPS */}

      <section className="py-4">
        <Container>
          <SectionHeading
            eyebrow="Our Structure"
            title="Growing Together"
            description="Each parish Guild may have three age groups."
          />

          <Row className="g-3">
            {ageGroups.map((group, index) => (
              <Col md={4} key={index}>
                <div
                  className="text-center p-3 p-lg-4 h-100"
                  style={{
                    backgroundColor: index === 1 ? NAVY : LIGHT,
                    borderRadius: "15px",
                  }}
                >
                  <div
                    className="fw-bold mb-2"
                    style={{
                      color: index === 1 ? "#E7C77D" : GOLD,
                      fontSize: "0.72rem",
                      letterSpacing: "1.5px",
                    }}
                  >
                    {group.number}
                  </div>

                  <div
                    className="mb-2"
                    style={{
                      color: index === 1 ? "#ffffff" : NAVY,
                      fontSize: "2rem",
                    }}
                  >
                    {group.icon}
                  </div>

                  <h4
                    className="fw-bold mb-1"
                    style={{
                      color: index === 1 ? "#ffffff" : NAVY,
                      fontSize: "1rem",
                    }}
                  >
                    {group.name}
                  </h4>

                  <p
                    className="mb-0"
                    style={{
                      color:
                        index === 1
                          ? "rgba(255,255,255,0.7)"
                          : MUTED,
                      fontSize: "0.82rem",
                    }}
                  >
                    {group.range}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* LEADERSHIP PYRAMID */}

      <section
        className="py-4"
        style={{
          background: "linear-gradient(180deg, #EEF3F9 0%, #FFFFFF 100%)",
        }}
      >
        <Container className="py-lg-2">
          <SectionHeading
            eyebrow="Leadership & Guidance"
            title="Our Leadership Structure"
            description="A structure of spiritual guidance, leadership, teamwork and mentorship."
          />

          <div className="d-flex flex-column align-items-center">
            {/* SPIRITUAL DIRECTOR */}

            <div className="w-100 d-flex justify-content-center">
              <LeaderCard
                leader={spiritualDirector}
                width="360px"
                dark
                large
              />
            </div>

            <div
              style={{
                width: "2px",
                height: "30px",
                backgroundColor: GOLD,
              }}
            />

            {/* CHAIRPERSON */}

            <div className="w-100 d-flex justify-content-center">
              <LeaderCard
                leader={chairperson}
                width="440px"
                accent={BLUE}
                large
              />
            </div>

            <div
              style={{
                width: "2px",
                height: "30px",
                backgroundColor: GOLD,
              }}
            />

            {/* VICE CHAIRPERSON */}

            <div className="w-100 d-flex justify-content-center">
              <LeaderCard
                leader={viceChairperson}
                width="500px"
                accent="#198754"
                large
              />
            </div>

            <div
              style={{
                width: "2px",
                height: "30px",
                backgroundColor: GOLD,
              }}
            />

            {/* EXECUTIVE COMMITTEE */}

            <div className="text-center mb-3">
              <span
                className="badge rounded-pill px-3 py-2"
                style={{
                  backgroundColor: NAVY,
                  color: "#ffffff",
                  letterSpacing: "1px",
                  fontSize: "0.65rem",
                }}
              >
                EXECUTIVE COMMITTEE
              </span>
            </div>

            <Row
              className="g-2 justify-content-center w-100"
              style={{ maxWidth: "900px" }}
            >
              {executives.map((leader, index) => (
                <Col xs={12} md={6} key={index}>
                  <LeaderCard
                    leader={leader}
                    accent={BLUE}
                  />
                </Col>
              ))}
            </Row>

            <div
              style={{
                width: "2px",
                height: "30px",
                backgroundColor: GOLD,
              }}
            />

            {/* MENTORS AND ADVISORS */}

            <div className="text-center mb-2">
              <span
                className="badge rounded-pill px-3 py-2"
                style={{
                  backgroundColor: "#F3E8CE",
                  color: NAVY,
                  letterSpacing: "1px",
                  fontSize: "0.65rem",
                }}
              >
                GUIDANCE & MENTORSHIP
              </span>
            </div>

            <LeaderCard
              leader={mentors}
              width="560px"
              background="#FFF9EC"
              accent={GOLD}
            />
          </div>

          <p
            className="text-center small mt-3 mb-0"
            style={{
              color: MUTED,
              fontSize: "0.75rem",
            }}
          >
            Guided by faith. United in service.
          </p>
        </Container>
      </section>

      {/* KEY DAYS */}

      <section className="py-4">
        <Container>
          <SectionHeading
            eyebrow="Save The Dates"
            title="Key Days & Celebrations"
            description="Important dates in the Guild calendar."
          />

          <Row className="g-2">
            {keyDays.map((day, index) => (
              <Col xs={12} sm={6} lg={3} key={index}>
                <div
                  className="h-100 p-3 text-center"
                  style={{
                    backgroundColor: LIGHT,
                    borderRadius: "13px",
                    borderBottom: `4px solid ${GOLD}`,
                  }}
                >
                  <div
                    className="mb-2"
                    style={{
                      color: GOLD,
                      fontSize: "1.5rem",
                    }}
                  >
                    <FaCalendarAlt />
                  </div>

                  <h5
                    className="fw-bold mb-1"
                    style={{
                      color: NAVY,
                      fontSize: "0.9rem",
                    }}
                  >
                    {day.date}
                  </h5>

                  <p
                    className="small mb-0"
                    style={{
                      color: MUTED,
                      fontSize: "0.78rem",
                    }}
                  >
                    {day.event}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FINAL CALL TO ACTION */}

      <section
        className="py-4"
        style={{
          background: `linear-gradient(110deg, ${NAVY}, #1B4A78)`,
        }}
      >
        <Container className="py-3">
          <Row className="justify-content-center text-center">
            <Col lg={9}>
              <div
                className="text-uppercase fw-bold mb-2"
                style={{
                  color: "#E7C77D",
                  fontSize: "0.68rem",
                  letterSpacing: "1.5px",
                }}
              >
                Be Part of Our Story
              </div>

              <h2
                className="fw-bold text-white mb-2"
                style={{
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                }}
              >
                Growing in Faith. Serving Together.
              </h2>

              <p
                className="mx-auto mb-3"
                style={{
                  maxWidth: "650px",
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: "1.7",
                  fontSize: "0.84rem",
                }}
              >
                Join the Agnes & Alois Youth Guild as we continue
                our journey of faith, prayer, holiness and service
                in the Church.
              </p>

              <div className="d-flex justify-content-center flex-wrap gap-2">
                <Button
                  as={Link}
                  to="/contact"
                  variant="warning"
                  size="sm"
                  className="fw-bold px-3 py-2"
                >
                  Get Involved <FaArrowRight className="ms-2" />
                </Button>

                <Button
                  as={Link}
                  to="/contact"
                  variant="outline-light"
                  size="sm"
                  className="px-3 py-2"
                >
                  Contact Us
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default AboutUs;
