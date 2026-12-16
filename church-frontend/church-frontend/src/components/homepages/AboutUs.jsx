import { useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaCross,
  FaHeart,
  FaHandsHelping,
  FaBible,
  FaPrayingHands,
  FaUsers,
  FaArrowRight,
  FaHistory,
  FaBullseye,
  FaStar,
  FaCalendarAlt,
  FaUserFriends,
  FaChurch,
} from 'react-icons/fa';

// Hero & History pictures
import heroImg from '../../assets/about/hero.png';
import soulsImg from '../../assets/about/souls.png';
import mbareImg from '../../assets/about/mbare.png';

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { number: '1954', label: 'Founded' },
    { number: '3', label: 'Age Groups' },
    { number: '10', label: 'Core Values' },
    { number: '2', label: 'Patron Saints' },
  ];

  const values = [
    { icon: <FaPrayingHands />, title: 'Runamato', desc: 'Prayer' },
    { icon: <FaBible />, title: 'Kuteerera', desc: 'Obedience' },
    { icon: <FaCross />, title: 'Utsvene', desc: 'Holiness' },
    { icon: <FaStar />, title: 'Kutsunga', desc: 'Commitment' },
    { icon: <FaHeart />, title: 'Rudo', desc: 'Love' },
    { icon: <FaHandsHelping />, title: 'Kuzvinipisa', desc: 'Humility' },
    { icon: <FaUsers />, title: 'Kuzvidzora', desc: 'Self-control' },
    { icon: <FaHeart />, title: 'Moyo murefu', desc: 'Patience' },
    { icon: <FaStar />, title: 'Rukudzo', desc: 'Respect' },
    { icon: <FaHandsHelping />, title: 'Mutsa', desc: 'Grace' },
  ];

  const timeline = [
    { year: '1954', event: 'Founded by Baba Alois Nyanhete at St Peters, Mbare, with help from Baba Henry Swift. Started with boys as Mass servers.' },
    { year: '1950s–60s', event: 'Spread to Mabvuku, Mufakose, Mtoko, Musami, Makumbi, Old & New Highfield, Glen Norah and Zengeza.' },
    { year: '1984', event: 'Passing of founder Baba Alois Nyanhete on 10 March.' },
    { year: 'Today', event: 'Active in the Archdiocese of Harare and other dioceses, forming boys and girls in holiness.' },
  ];

  const stages = [
    { name: 'Mushanyi', desc: 'Visitor — 4 weeks or more, learns about the guild.' },
    { name: 'Stage 1 (Uedzwa hwokutanga)', desc: '9 months of prayer and teaching.' },
    { name: 'Stage 2 (Uedzwa hwechipiri)', desc: 'Sacraments, God\'s law, Church and Guild constitution.' },
    { name: 'Full Member', desc: 'Receives the blessed uniform and medal.' },
  ];

  const ageGroups = [
    { name: 'Juniors', range: 'Under 14', icon: <FaUserFriends /> },
    { name: 'Intermediates', range: '14–18', icon: <FaUsers /> },
    { name: 'Seniors', range: 'Over 18', icon: <FaUserFriends /> },
  ];

  const keyDays = [
    { date: '21 January', event: 'St. Agnes' },
    { date: '21 June', event: 'St. Aloysius Gonzaga' },
    { date: 'First Sunday of July', event: 'Vocations Day' },
    { date: '10 March', event: 'Baba Alois Nyanhete (founder, died 1984)' },
  ];

  // Colour cards with matching border colors
  const colours = [
    { name: 'White', meaning: 'Baptism and holiness', color: '#ffffff', border: '#d1d5db' },
    { name: 'Blue', meaning: 'Commitment', color: '#0b5ed7', border: '#0b5ed7' },
    { name: 'Green', meaning: 'Hope', color: '#198754', border: '#198754' },
    { name: 'Yellow', meaning: 'Joy in Jesus Christ', color: '#f5b800', border: '#f5b800' },
  ];

  return (
    <div className="about-page">
      {/* HERO — Overlapping Collage Left (hero.png + souls.png), Simple About Us Right */}
      <section
        className="position-relative overflow-hidden py-5"
        style={{ backgroundColor: '#f8f7f4' }}
      >
        <div
          className="position-absolute rounded-circle"
          style={{
            width: '280px',
            height: '280px',
            backgroundColor: '#e8e2d5',
            top: '20px',
            left: '-60px',
            zIndex: 0,
          }}
        />

        <Container className="position-relative" style={{ zIndex: 1 }}>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div
                className="position-relative mx-auto"
                style={{ maxWidth: '500px', height: '460px' }}
              >
                <img
                  src={heroImg}
                  alt="Agnes and Alois Youth Guild"
                  className="rounded-4 shadow position-absolute"
                  style={{
                    width: '68%',
                    height: '82%',
                    objectFit: 'cover',
                    top: '25px',
                    left: '0',
                    border: '5px solid #fff',
                    zIndex: 1,
                  }}
                />

                <img
                  src={soulsImg}
                  alt="Guild youth"
                  className="rounded-4 shadow position-absolute"
                  style={{
                    width: '52%',
                    height: '58%',
                    objectFit: 'cover',
                    top: '10px',
                    right: '0',
                    border: '5px solid #fff',
                    zIndex: 2,
                  }}
                />

                <div
                  className="position-absolute bg-white rounded-3 shadow px-3 py-2 fw-bold text-center"
                  style={{
                    bottom: '18px',
                    right: '6px',
                    zIndex: 3,
                    color: '#0b2e59',
                    fontSize: '0.78rem',
                    letterSpacing: '1px',
                    border: '1px solid #eee',
                  }}
                >
                  FAITH • SERVICE • UNITY
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="d-flex align-items-center mb-2">
                <span
                  style={{
                    display: 'inline-block',
                    width: '28px',
                    height: '2px',
                    backgroundColor: '#c59b27',
                    marginRight: '10px',
                  }}
                />
                <span
                  className="fw-semibold text-uppercase"
                  style={{ color: '#0b2e59', letterSpacing: '1.2px', fontSize: '0.75rem' }}
                >
                  About Us
                </span>
              </div>

              <h1 className="fw-bold mb-3" style={{ color: '#0b2e59', fontSize: '2rem', lineHeight: '1.2' }}>
                Agnes &amp; Alois Youth Guild
              </h1>

              <p className="fw-semibold mb-3" style={{ color: '#0b2e59', fontSize: '0.95rem' }}>
                “Regai vana vadiki vauye kwandiri” — Mark 10:13–16
              </p>

              <p className="text-muted mb-4" style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>
                Founded in 1954 by Baba Alois Nyanhete at St Peters, Mbare, the Agnes and Alois
                Youth Guild brings together boys and girls of the Archdiocese of Harare to know
                God, love and defend holiness, and grow as strong members of the Church.
              </p>

              <Button
                variant="warning"
                size="sm"
                className="fw-bold px-4 py-2"
                as={Link}
                to="/contact"
              >
                Join Us <FaArrowRight className="ms-2" />
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* VISION + MISSION */}
      <section className="py-4">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Who We Are</Badge>
              <h2 className="h4 fw-bold">Vision &amp; Mission</h2>
            </Col>
          </Row>
          <Row className="g-4">
            <Col md={6}>
              <div className="p-4 h-100 bg-white rounded shadow-sm border-start border-4 border-warning">
                <FaBullseye size={28} className="text-warning mb-2" />
                <h4 className="h5 fw-bold">Vision</h4>
                <p className="text-muted small mb-0">
                  Boys and girls who know God, love and defend holiness, are strong members
                  of the Church and good citizens, who will become good parents and guardians
                  of tomorrow, and enter heaven as saints like Agnes and Alois.
                </p>
              </div>
            </Col>
            <Col md={6}>
              <div className="p-4 h-100 bg-white rounded shadow-sm border-start border-4 border-warning">
                <FaPrayingHands size={28} className="text-warning mb-2" />
                <h4 className="h5 fw-bold">Mission</h4>
                <p className="text-muted small mb-0">
                  To gather and help girls and boys who love prayer, who have received Jesus
                  in their lives from childhood, so that they become true worshippers who
                  worship God in spirit and truth.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* HISTORY */}
      <section className="py-4 bg-light">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Our Story</Badge>
              <h2 className="h4 fw-bold">Nhoroondo yeChita</h2>
              <p className="text-muted small mb-0">Founded in 1954 at St Peters, Mbare.</p>
            </Col>
          </Row>
          <Row className="align-items-center">
            <Col lg={6}>
              {timeline.map((item, idx) => (
                <div key={idx} className="p-3 mb-3 bg-white rounded shadow-sm border-start border-4 border-warning">
                  <h5 className="h6 mb-1"><span className="text-warning">{item.year}</span> — {item.event}</h5>
                </div>
              ))}
            </Col>
            <Col lg={6}>
              <img
                src={mbareImg}
                alt="St Peters Mbare - Guild History"
                className="img-fluid rounded shadow"
                style={{ height: '320px', width: '100%', objectFit: 'cover' }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* PATRON SAINTS */}
      <section className="py-4">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Our Patrons</Badge>
              <h2 className="h4 fw-bold">St. Agnes &amp; St. Aloysius Gonzaga</h2>
            </Col>
          </Row>
          <Row className="g-4">
            <Col md={6}>
              <Card className="h-100 shadow-sm">
                <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
                  <FaCross size={40} className="text-warning" />
                </div>
                <Card.Body>
                  <Card.Title className="h6 fw-bold">St. Agnes</Card.Title>
                  <Card.Text className="text-muted small mb-0">
                    Virgin and martyr of the early Church. Feast day: <strong>21 January</strong>.
                    A model of purity and courage in faith.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="h-100 shadow-sm">
                <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
                  <FaCross size={40} className="text-warning" />
                </div>
                <Card.Body>
                  <Card.Title className="h6 fw-bold">St. Aloysius Gonzaga</Card.Title>
                  <Card.Text className="text-muted small mb-0">
                    Born 9 March 1568 in Castiglione, Italy. Jesuit. Died 21 June 1591 at age 23
                    while caring for plague victims. Feast day: <strong>21 June</strong>.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CORE VALUES */}
      <section className="py-4 bg-light">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">What We Stand For</Badge>
              <h2 className="h4 fw-bold">Core Values</h2>
            </Col>
          </Row>
          <Row className="g-3">
            {values.map((v, i) => (
              <Col key={i} md={4} sm={6}>
                <div className="p-3 bg-white rounded shadow-sm h-100 d-flex align-items-center">
                  <div className="text-warning me-3" style={{ fontSize: '1.2rem' }}>{v.icon}</div>
                  <div>
                    <div className="fw-bold small">{v.title}</div>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>{v.desc}</div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* EMBLEM & COLOURS */}
      <section className="py-4">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Official Emblem</Badge>
              <h2 className="h4 fw-bold">Colours &amp; Their Meaning</h2>
            </Col>
          </Row>
          <Row className="align-items-center">
            <Col lg={4} className="text-center mb-4 mb-lg-0">
              <div className="bg-light rounded d-inline-flex align-items-center justify-content-center" style={{ width: '160px', height: '160px' }}>
                <FaChurch size={50} className="text-warning" />
              </div>
            </Col>
            <Col lg={8}>
              <Row className="g-3">
                {colours.map((c, i) => (
                  <Col key={i} sm={6}>
                    <div
                      className="p-3 bg-white rounded shadow-sm h-100"
                      style={{
                        borderLeft: `5px solid ${c.border}`,
                      }}
                    >
                      <div className="fw-bold small">{c.name}</div>
                      <div className="text-muted" style={{ fontSize: '0.8rem' }}>{c.meaning}</div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* MEMBERSHIP STAGES */}
      <section className="py-4 bg-light">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Becoming a Member</Badge>
              <h2 className="h4 fw-bold">Membership Stages</h2>
            </Col>
          </Row>
          <Row className="g-3">
            {stages.map((s, i) => (
              <Col key={i} md={3} sm={6}>
                <div className="p-3 bg-white rounded shadow-sm h-100 text-center">
                  <div className="h4 fw-bold text-warning mb-1">{i + 1}</div>
                  <h6 className="fw-bold" style={{ fontSize: '0.85rem' }}>{s.name}</h6>
                  <p className="text-muted mb-0" style={{ fontSize: '0.78rem' }}>{s.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* AGE GROUPS */}
      <section className="py-4">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Structure</Badge>
              <h2 className="h4 fw-bold">Age Groups</h2>
              <p className="text-muted small mb-0">Each parish guild may have three groups.</p>
            </Col>
          </Row>
          <Row className="g-4">
            {ageGroups.map((g, i) => (
              <Col key={i} md={4}>
                <div className="p-3 text-center bg-white rounded shadow-sm h-100">
                  <div className="text-warning" style={{ fontSize: '1.8rem' }}>{g.icon}</div>
                  <h5 className="h6 fw-bold mt-2">{g.name}</h5>
                  <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>{g.range}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* STATISTICS */}
      <section className="py-4 bg-dark text-white">
        <Container>
          <Row className="text-center mb-3">
            <Col>
              <h2 className="h4 fw-bold">The Guild in Numbers</h2>
            </Col>
          </Row>
          <Row className="text-center">
            {stats.map((stat, idx) => (
              <Col key={idx} md={3} sm={6} className="mb-3">
                <div className="p-2">
                  <div className="h3 fw-bold text-warning mb-0">{stat.number}</div>
                  <div className="text-white-50 small">{stat.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* KEY DAYS */}
      <section className="py-4 bg-light">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Calendar</Badge>
              <h2 className="h4 fw-bold">Key Days &amp; Celebrations</h2>
            </Col>
          </Row>
          <Row className="g-3">
            {keyDays.map((d, i) => (
              <Col key={i} md={3} sm={6}>
                <div className="p-3 bg-white rounded shadow-sm h-100 text-center">
                  <FaCalendarAlt size={22} className="text-warning mb-2" />
                  <div className="fw-bold small">{d.date}</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>{d.event}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* LEADERSHIP PREVIEW */}
      <section className="py-4">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <Badge bg="warning" text="dark" className="mb-2">Leadership</Badge>
              <h2 className="h4 fw-bold">Guild Structure</h2>
              <p className="text-muted small mb-0">Guided by the Spiritual Director and the Guild Council.</p>
            </Col>
          </Row>
          <Row>
            {[
              { name: 'Baba voZvomweya', role: 'Spiritual Director' },
              { name: 'Sachigaro', role: 'Chairperson' },
              { name: 'Samunyori', role: 'Secretary' },
              { name: 'Sahomwe', role: 'Treasurer' },
              { name: 'Vana Sekuru & Vana Tete', role: 'Mentors' },
              { name: 'Organising Secretaries', role: 'Coordinators' },
            ].map((leader, idx) => (
              <Col key={idx} lg={4} md={6} className="mb-3">
                <Card className="h-100 text-center shadow-sm">
                  <div className="bg-light rounded-circle mx-auto mt-3 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                    <FaUsers size={32} className="text-secondary" />
                  </div>
                  <Card.Body className="py-3">
                    <Card.Title className="h6 fw-bold mb-1" style={{ fontSize: '0.88rem' }}>{leader.name}</Card.Title>
                    <Card.Text className="text-muted mb-0" style={{ fontSize: '0.78rem' }}>{leader.role}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-4 bg-primary text-white">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h2 className="h4 fw-bold">Join Us in Faith &amp; Service</h2>
              <p className="text-white-50 small">
                Whether you are a lifelong Catholic or exploring the faith, we welcome you
                to the Agnes and Alois Youth Guild.
              </p>
              <div className="mt-3">
                <Button variant="warning" size="sm" className="me-3 fw-bold" as={Link} to="/contact">
                  Get Involved
                </Button>
                <Button variant="outline-light" size="sm" as={Link} to="/contact">Contact Us</Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;