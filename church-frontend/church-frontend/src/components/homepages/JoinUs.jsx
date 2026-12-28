// src/components/homepages/Join.jsx
import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Form,
  Accordion,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaHandsHelping,
  FaHeart,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import apiClient from "../../utils/axiosConfig";

const NAVY = "#102B50";
const GOLD = "#C49A45";
const LIGHT = "#F6F8FB";

/* ---------- reusable motion presets ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardHover = {
  rest: { y: 0, boxShadow: "0 2px 8px rgba(16,43,80,0.08)" },
  hover: { y: -6, boxShadow: "0 12px 28px rgba(16,43,80,0.16)" },
};

const Join = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    parish: "",
    interest: "",
    message: "",
  });
  const [parishes, setParishes] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    apiClient
      .get("/parishes")
      .then((r) => setParishes(Array.isArray(r.data) ? r.data : r.data?.data || []))
      .catch(() => {});
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setDone(false);

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      setError("First name, last name and email are required.");
      return;
    }

    try {
      setSubmitting(true);
      await apiClient.post("/join", {
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
      });
      setDone(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        parish: "",
        interest: "",
        message: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const ways = [
    { icon: <FaHeart />, title: "Become a Member", desc: "Register as a parishioner and be part of our faith community.", to: "#register" },
    { icon: <FaHandsHelping />, title: "Volunteer", desc: "Offer your time and talents to serve the Church and community.", to: "/ministries" },
    { icon: <FaUsers />, title: "Join a Ministry", desc: "Find your place in one of our many ministries and outreach programs.", to: "/ministries" },
  ];

  const steps = [
    { step: "01", title: "We receive your form", desc: "Our welcome team gets notified immediately." },
    { step: "02", title: "We reach out", desc: "Someone contacts you within 48 hours to say hello." },
    { step: "03", title: "You're invited", desc: "We help you connect with your nearest parish and a small group." },
    { step: "04", title: "You belong", desc: "Come to Mass, meet people, and find your place to serve." },
  ];

  const faqs = [
    ["Do I need to be Catholic to join?", "You're welcome to register as a friend of the Archdiocese. If you're exploring the faith, we'll connect you with RCIA/faith formation at your nearest parish."],
    ["Is there a cost?", "No. Joining the community is free. Some programmes (retreats, pilgrimages) may have optional costs."],
    ["Which parish should I choose?", "Pick the one closest to you. If you're unsure, select 'Other / Not sure yet' and we'll help you find one."],
    ["How will I be contacted?", "A member of the welcome team will call or email you within 48 hours."],
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>

      {/* ================= COMPACT HERO ================= */}
      <section
        className="text-white position-relative overflow-hidden"
        style={{ background: `linear-gradient(115deg, ${NAVY} 0%, #183F69 65%, #254E78 100%)` }}
      >
        <Container className="py-4">
          <Row className="align-items-center">
            <Col lg={8}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="px-3 py-2 mb-2" style={{ backgroundColor: GOLD, color: NAVY, letterSpacing: "1px" }}>
                  <FaHandsHelping className="me-2" />
                  JOIN THE FAMILY
                </Badge>
                <h1 className="display-5 fw-bold mb-2" style={{ letterSpacing: "-0.5px" }}>
                  Come As You Are.{" "}
                  <span style={{ color: GOLD }}>There's A Place For You.</span>
                </h1>
                <p className="mb-3" style={{ color: "rgba(255,255,255,0.8)", maxWidth: 600, lineHeight: 1.7 }}>
                  Returning to the faith, new to Harare, or looking for a community — the Archdiocese of Harare welcomes you.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Button href="#register" className="px-4 py-2 fw-bold border-0" style={{ backgroundColor: GOLD, color: NAVY }}>
                    Register Now <FaArrowRight className="ms-2" />
                  </Button>
                  <Button as={Link} to="/parishes" variant="outline-light" className="px-4 py-2 fw-semibold">
                    Find a Parish
                  </Button>
                </div>
              </motion.div>
            </Col>
            <Col lg={4} className="text-center d-none d-lg-block">
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <FaHandsHelping style={{ fontSize: 90, color: "rgba(255,255,255,0.12)" }} />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= STATS STRIP ================= */}
      <section className="py-3 bg-white shadow-sm">
        <Container>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Row className="text-center">
              {[
                { n: "50+", l: "Parishes" },
                { n: "12", l: "Deaneries" },
                { n: "10k+", l: "Faithful" },
                { n: "20+", l: "Ministries" },
              ].map((s) => (
                <Col key={s.l} xs={6} md={3} className="py-2">
                  <motion.div variants={fadeUp}>
                    <h4 className="fw-bold mb-0" style={{ color: NAVY }}>{s.n}</h4>
                    <small className="text-muted text-uppercase" style={{ letterSpacing: 1 }}>{s.l}</small>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* ================= WAYS TO GET INVOLVED ================= */}
      <section className="py-5" style={{ backgroundColor: LIGHT }}>
        <Container>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-4">
            <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>
              How to Get Involved
            </span>
            <h2 className="fw-bold mt-2" style={{ color: NAVY }}>There Are Many Ways To Belong</h2>
            <p className="text-muted mb-0">Find the one that fits where you are right now.</p>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Row className="g-4">
              {ways.map((way, idx) => (
                <Col key={idx} lg={4} md={6}>
                  <motion.div
                    variants={fadeUp}
                    whileHover="hover"
                    initial="rest"
                    animate="rest"
                    className="h-100"
                  >
                    <motion.div variants={cardHover} className="h-100">
                      <Card className="h-100 text-center border-0" style={{ borderTop: `4px solid ${GOLD}`, borderRadius: 14 }}>
                        <Card.Body className="p-4">
                          <div className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                            style={{ width: 56, height: 56, borderRadius: "50%", background: "#F0F3F7", color: NAVY, fontSize: 24 }}>
                            {way.icon}
                          </div>
                          <Card.Title className="fw-bold" style={{ color: NAVY }}>{way.title}</Card.Title>
                          <Card.Text className="text-muted small">{way.desc}</Card.Text>
                          <Button as={Link} to={way.to} variant="link" className="fw-bold text-decoration-none" style={{ color: NAVY }}>
                            Learn more <FaArrowRight className="ms-1" />
                          </Button>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* ================= REGISTRATION FORM ================= */}
      <section className="py-5 bg-white" id="register">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Card className="shadow-sm border-0" style={{ borderRadius: 18 }}>
                  <Card.Body className="p-4 p-lg-5">
                    <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>
                      Register
                    </span>
                    <h3 className="fw-bold mt-2 mb-1" style={{ color: NAVY }}>Join the Archdiocese</h3>
                    <p className="text-muted mb-4">Fill in the form below and our welcome team will reach out within 48 hours.</p>

                    {done && (
                      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="alert alert-success d-flex align-items-center">
                        <FaCheckCircle className="me-2" />
                        Thank you! A member of our team will contact you within 48 hours.
                      </motion.div>
                    )}
                    {error && (
                      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="alert alert-danger">
                        {error}
                      </motion.div>
                    )}

                    <Form onSubmit={handleSubmit} noValidate>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>First Name *</Form.Label>
                            <Form.Control type="text" name="firstName" placeholder="Enter first name" value={form.firstName} onChange={handleChange} />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Last Name *</Form.Label>
                            <Form.Control type="text" name="lastName" placeholder="Enter last name" value={form.lastName} onChange={handleChange} />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email Address *</Form.Label>
                            <Form.Control type="email" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control type="tel" name="phone" placeholder="Enter phone number" value={form.phone} onChange={handleChange} />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label>Parish</Form.Label>
                        <Form.Select name="parish" value={form.parish} onChange={handleChange}>
                          <option value="">Select your parish</option>
                          {parishes.map((p) => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                          <option value="other">Other / Not sure yet</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>How would you like to get involved?</Form.Label>
                        <Form.Select name="interest" value={form.interest} onChange={handleChange}>
                          <option value="">Select an option</option>
                          <option value="member">Become a parishioner</option>
                          <option value="volunteer">Volunteer</option>
                          <option value="ministry">Join a ministry</option>
                          <option value="learn">Learn more about the faith</option>
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Message (Optional)</Form.Label>
                        <Form.Control as="textarea" rows={3} name="message" placeholder="Tell us more about yourself..." value={form.message} onChange={handleChange} />
                      </Form.Group>

                      <Button type="submit" disabled={submitting} className="w-100 fw-bold border-0 py-3" style={{ backgroundColor: NAVY, color: "white" }}>
                        {submitting ? "Submitting..." : "Submit"} <FaArrowRight className="ms-2" />
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= WHAT HAPPENS NEXT ================= */}
      <section className="py-5" style={{ backgroundColor: LIGHT }}>
        <Container>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-4">
            <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>
              The Journey
            </span>
            <h2 className="fw-bold mt-2" style={{ color: NAVY }}>What Happens Next?</h2>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Row className="g-4">
              {steps.map((s) => (
                <Col lg={3} md={6} key={s.step}>
                  <motion.div variants={fadeUp} className="h-100">
                    <motion.div variants={cardHover} whileHover="hover" initial="rest" animate="rest" className="h-100">
                      <div className="bg-white p-4 h-100" style={{ borderRadius: 14, borderLeft: `4px solid ${GOLD}` }}>
                        <h3 className="fw-bold" style={{ color: GOLD }}>{s.step}</h3>
                        <h5 className="fw-bold" style={{ color: NAVY }}>{s.title}</h5>
                        <p className="small text-muted mb-0">{s.desc}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-5 bg-white">
        <Container style={{ maxWidth: 820 }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-4">
            <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>
              Questions
            </span>
            <h2 className="fw-bold mt-2" style={{ color: NAVY }}>Common Questions</h2>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Accordion>
              {faqs.map(([q, a], i) => (
                <Accordion.Item eventKey={String(i)} key={i}>
                  <Accordion.Header>{q}</Accordion.Header>
                  <Accordion.Body className="text-muted">{a}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </motion.div>
        </Container>
      </section>

      {/* ================= CONTACT ALTERNATIVE ================= */}
      <section className="py-5" style={{ backgroundColor: LIGHT }}>
        <Container>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Row className="align-items-center g-4">
              <Col lg={6}>
                <h3 className="fw-bold" style={{ color: NAVY }}>Prefer to talk to someone?</h3>
                <p className="text-muted mb-0">Our welcome team is happy to help — call, email, or send a message.</p>
              </Col>
              <Col lg={6}>
                <div className="d-flex flex-wrap gap-3 justify-content-lg-end">
                  <Button as={Link} to="/contact" className="fw-bold border-0 px-4 py-2" style={{ backgroundColor: NAVY, color: "white" }}>
                    Contact Us
                  </Button>
                  <Button href="tel:+263242000000" variant="outline-dark" className="fw-bold px-4 py-2">
                    <FaPhone className="me-2" /> Call
                  </Button>
                  <Button href="mailto:info@archdioceseofharare.org" variant="outline-dark" className="fw-bold px-4 py-2">
                    <FaEnvelope className="me-2" /> Email
                  </Button>
                </div>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* ================= CTA BANNER ================= */}
      <section className="py-4 text-white" style={{ background: `linear-gradient(120deg, ${NAVY}, #1E4168)` }}>
        <Container>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Row className="align-items-center text-center text-lg-start">
              <Col lg={8}>
                <h3 className="fw-bold mb-1">We Welcome You</h3>
                <p className="text-white-50 mb-0">
                  Come as you are. There's a place for you in the Archdiocese of Harare.
                </p>
              </Col>
              <Col lg={4} className="text-lg-end mt-3 mt-lg-0">
                <Button as={Link} to="/parishes" className="px-4 py-2 fw-bold border-0 me-2" style={{ backgroundColor: GOLD, color: NAVY }}>
                  <FaCalendarAlt className="me-2" /> Visit a Parish
                </Button>
                <Button as={Link} to="/contact" variant="outline-light" className="px-4 py-2 fw-semibold">
                  Contact Us
                </Button>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </section>

    </motion.div>
  );
};

export default Join;