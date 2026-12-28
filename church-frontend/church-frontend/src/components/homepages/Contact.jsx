// src/components/homepages/Contact.jsx
import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Badge, Form, Accordion } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaAddressBook, FaEnvelope, FaPhone, FaGlobe, FaMapMarkerAlt,
  FaFacebook, FaYoutube, FaClock, FaPaperPlane, FaWhatsapp,
  FaCheckCircle, FaUsers, FaChurch, FaExclamationTriangle, FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";
import apiClient from "../../utils/axiosConfig";

const NAVY = "#102B50";
const GOLD = "#C49A45";
const LIGHT = "#F6F8FB";

const CONTACT = {
  officeName: "Archdiocese Head Office",
  address: "123 Cathedral Street, Harare, Zimbabwe",
  phone: "+263 242 700 000",
  whatsapp: "263242700000",
  email: "info@archdiocese.org",
  website: "www.archdiocese.org",
  facebook: "https://facebook.com/archdiocese",
  youtube: "https://youtube.com/@archdiocese",
  hours: "Mon – Fri · 8:00 AM – 4:30 PM",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const cardHover = {
  rest: { y: 0, boxShadow: "0 2px 8px rgba(16,43,80,0.08)" },
  hover: { y: -6, boxShadow: "0 12px 28px rgba(16,43,80,0.16)" },
};

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", department: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setDone(false);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Name, email and message are required.");
      return;
    }
    try {
      setSubmitting(true);
      await apiClient.post("/contact", {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setDone(true);
      setForm({ name: "", email: "", department: "", subject: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const infoCards = [
    { icon: FaMapMarkerAlt, label: "Visit Us", value: CONTACT.address, theme: NAVY },
    { icon: FaPhone, label: "Call Us", value: CONTACT.phone, theme: GOLD },
    { icon: FaEnvelope, label: "Email Us", value: CONTACT.email, theme: NAVY },
    { icon: FaClock, label: "Office Hours", value: CONTACT.hours, theme: GOLD },
  ];

  const intents = [
    { icon: FaUsers, title: "Join the Church", desc: "Register as a parishioner or explore the faith.", to: "/join" },
    { icon: FaChurch, title: "Find a Parish", desc: "Locate your nearest parish and Mass times.", to: "/parishes" },
    { icon: FaPhone, title: "Talk to a Priest", desc: "Sacraments, confession, pastoral care.", to: "/parishes" },
    { icon: FaExclamationTriangle, title: "Report an Issue", desc: "Safeguarding, abuse, or website problems.", to: "/contact" },
  ];

  const faqs = [
    ["How quickly will I get a reply?", "We usually respond within 2 business days. For urgent matters, call or WhatsApp the office directly."],
    ["Can I request a priest for a funeral or hospital visit?", "Yes. Call the office and we'll connect you with the parish priest nearest to you."],
    ["How do I report a safeguarding concern?", "Select 'Report an Issue' above or email safeguarding@archdiocese.org. All reports are confidential."],
    ["Can I submit an event for the website?", "Yes — use the form and choose 'Events' as the department, or visit the Events page."],
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} style={{ background: LIGHT, minHeight: "100vh" }}>

      {/* ================= COMPACT HERO ================= */}
      <section
        className="text-white position-relative overflow-hidden"
        style={{ background: `linear-gradient(115deg, ${NAVY} 0%, #183F69 65%, #254E78 100%)` }}
      >
        <Container className="py-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
            <Badge className="px-3 py-2 mb-2" style={{ backgroundColor: GOLD, color: NAVY, letterSpacing: "1px" }}>
              <FaAddressBook className="me-2" /> GET IN TOUCH
            </Badge>
            <h1 className="display-5 fw-bold mb-2" style={{ letterSpacing: "-0.5px" }}>
              We'd Love To <span style={{ color: GOLD }}>Hear From You</span>
            </h1>
            <p className="mb-0 mx-auto" style={{ maxWidth: 560, color: "rgba(255,255,255,0.8)", lineHeight: 1.7 }}>
              Reach us through any of the channels below — or send a message and we'll get back within 2 business days.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ================= INFO CARDS ================= */}
      <Container style={{ marginTop: -48 }}>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Row className="g-3 g-md-4">
            {infoCards.map((item, i) => {
              const Icon = item.icon;
              return (
                <Col md={6} lg={3} key={i}>
                  <motion.div variants={fadeUp} className="h-100">
                    <motion.div variants={cardHover} whileHover="hover" initial="rest" animate="rest" className="h-100">
                      <Card className="border-0 h-100" style={{ borderRadius: 16, borderTop: `4px solid ${item.theme}` }}>
                        <Card.Body className="p-4 text-center">
                          <div className="d-inline-flex align-items-center justify-content-center mb-3"
                            style={{ width: 56, height: 56, borderRadius: 14, background: item.theme === NAVY ? "#E9EEF5" : "#F7EFE1", color: item.theme }}>
                            <Icon size={22} />
                          </div>
                          <div className="fw-bold mb-1" style={{ color: NAVY }}>{item.label}</div>
                          <div className="text-muted small" style={{ wordBreak: "break-word" }}>{item.value}</div>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </motion.div>

        {/* ================= QUICK INTENTS ================= */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-5">
          <div className="text-center mb-4">
            <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>Quick Actions</span>
            <h3 className="fw-bold mt-2" style={{ color: NAVY }}>How Can We Help?</h3>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Row className="g-3">
              {intents.map((it, i) => {
                const Icon = it.icon;
                return (
                  <Col md={6} lg={3} key={i}>
                    <motion.div variants={fadeUp} className="h-100">
                      <motion.div variants={cardHover} whileHover="hover" initial="rest" animate="rest" className="h-100">
                        <Card as={Link} to={it.to} className="border-0 h-100 text-decoration-none" style={{ borderRadius: 14 }}>
                          <Card.Body className="p-4">
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center"
                              style={{ width: 44, height: 44, borderRadius: 12, background: "#E9EEF5", color: NAVY }}>
                              <Icon size={18} />
                            </div>
                            <h6 className="fw-bold" style={{ color: NAVY }}>{it.title}</h6>
                            <p className="small text-muted mb-0">{it.desc}</p>
                          </Card.Body>
                        </Card>
                      </motion.div>
                    </motion.div>
                  </Col>
                );
              })}
            </Row>
          </motion.div>
        </motion.div>

        {/* ================= FORM + OFFICE ================= */}
        <Row className="g-4 mt-5">
          <Col lg={7}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <Card className="border-0 h-100" style={{ borderRadius: 18 }}>
                <Card.Body className="p-4 p-md-5">
                  <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>Message</span>
                  <h4 className="fw-bold mt-2 mb-1" style={{ color: NAVY }}>Send us a message</h4>
                  <p className="text-muted small mb-4">We usually reply within 2 business days.</p>

                  {done && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="alert alert-success d-flex align-items-center">
                      <FaCheckCircle className="me-2" /> Thank you! We'll be in touch shortly.
                    </motion.div>
                  )}
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="alert alert-danger">{error}</motion.div>
                  )}

                  <Form onSubmit={handleSubmit} noValidate>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-semibold text-uppercase" style={{ color: "#475569", letterSpacing: "0.4px" }}>Full Name *</Form.Label>
                          <Form.Control name="name" value={form.name} onChange={handleChange} placeholder="John Doe" style={{ borderRadius: 10, padding: "10px 14px" }} />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-semibold text-uppercase" style={{ color: "#475569", letterSpacing: "0.4px" }}>Email *</Form.Label>
                          <Form.Control type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" style={{ borderRadius: 10, padding: "10px 14px" }} />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-semibold text-uppercase" style={{ color: "#475569", letterSpacing: "0.4px" }}>Department</Form.Label>
                          <Form.Select name="department" value={form.department} onChange={handleChange} style={{ borderRadius: 10, padding: "10px 14px" }}>
                            <option value="">General enquiry</option>
                            <option value="vocations">Vocations</option>
                            <option value="youth">Youth</option>
                            <option value="media">Media & Communications</option>
                            <option value="safeguarding">Safeguarding</option>
                            <option value="events">Events</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-semibold text-uppercase" style={{ color: "#475569", letterSpacing: "0.4px" }}>Subject</Form.Label>
                          <Form.Control name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" style={{ borderRadius: 10, padding: "10px 14px" }} />
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="small fw-semibold text-uppercase" style={{ color: "#475569", letterSpacing: "0.4px" }}>Message *</Form.Label>
                          <Form.Control as="textarea" rows={5} name="message" value={form.message} onChange={handleChange} placeholder="Write your message..." style={{ borderRadius: 10, padding: "10px 14px" }} />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Button type="submit" disabled={submitting} className="mt-4 d-inline-flex align-items-center gap-2 fw-bold border-0"
                      style={{ borderRadius: 10, padding: "11px 24px", backgroundColor: NAVY, color: "white" }}>
                      <FaPaperPlane /> {submitting ? "Sending..." : "Send Message"}
                    </Button>
                  </Form>

                  {/* Socials */}
                  <div className="mt-5 pt-4" style={{ borderTop: "1px solid #eef2f7" }}>
                    <div className="small fw-semibold text-uppercase mb-3" style={{ color: "#94a3b8", letterSpacing: "0.5px" }}>Follow Us</div>
                    <div className="d-flex gap-2 flex-wrap">
                      <a href={CONTACT.facebook} target="_blank" rel="noreferrer" className="social-btn"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 10, background: "#E9EEF5", color: NAVY, textDecoration: "none", fontWeight: 600, fontSize: 14 }}>
                        <FaFacebook /> Facebook
                      </a>
                      <a href={CONTACT.youtube} target="_blank" rel="noreferrer" className="social-btn"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 10, background: "#F7EFE1", color: GOLD, textDecoration: "none", fontWeight: 600, fontSize: 14 }}>
                        <FaYoutube /> YouTube
                      </a>
                      <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="social-btn"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 10, background: "#E7F6EE", color: "#1B7F4B", textDecoration: "none", fontWeight: 600, fontSize: 14 }}>
                        <FaWhatsapp /> WhatsApp
                      </a>
                      <a href={`mailto:${CONTACT.email}`} className="social-btn"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 10, background: "#E9EEF5", color: NAVY, textDecoration: "none", fontWeight: 600, fontSize: 14 }}>
                        <FaEnvelope /> Email
                      </a>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          <Col lg={5}>
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <motion.div variants={fadeUp}>
                <Card className="border-0 mb-4" style={{ borderRadius: 16, borderTop: `4px solid ${GOLD}` }}>
                  <Card.Body className="p-4">
                    <h5 className="fw-bold mb-3" style={{ color: NAVY }}>{CONTACT.officeName}</h5>

                    {[
                      { icon: FaMapMarkerAlt, label: "Address", value: CONTACT.address, theme: NAVY },
                      { icon: FaPhone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone}`, theme: GOLD },
                      { icon: FaEnvelope, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, theme: NAVY },
                    ].map((row, i) => {
                      const Icon = row.icon;
                      return (
                        <div key={i} className="d-flex align-items-start gap-3 mb-3">
                          <div className="d-flex align-items-center justify-content-center flex-shrink-0"
                            style={{ width: 36, height: 36, borderRadius: 10, background: row.theme === NAVY ? "#E9EEF5" : "#F7EFE1", color: row.theme }}>
                            <Icon size={14} />
                          </div>
                          <div>
                            <div className="small text-muted text-uppercase fw-semibold" style={{ letterSpacing: "0.4px" }}>{row.label}</div>
                            {row.href ? (
                              <a href={row.href} className="fw-medium text-decoration-none" style={{ color: NAVY }}>{row.value}</a>
                            ) : (
                              <div className="fw-medium" style={{ color: NAVY }}>{row.value}</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </Card.Body>
                </Card>
              </motion.div>

              <motion.div variants={fadeUp}>
                <Card className="border-0 overflow-hidden" style={{ borderRadius: 16 }}>
                  <iframe
                    title="Archdiocese location"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=31.02%2C-17.85%2C31.09%2C-17.80&layer=mapnik&marker=-17.825%2C31.05"
                    style={{ width: "100%", height: 280, border: 0 }}
                    loading="lazy"
                  />
                </Card>
              </motion.div>
            </motion.div>
          </Col>
        </Row>

        {/* ================= FAQ ================= */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="my-5" style={{ maxWidth: 820, margin: "0 auto" }}>
          <div className="text-center mb-4">
            <span className="fw-bold text-uppercase" style={{ color: GOLD, letterSpacing: "2px", fontSize: 13 }}>Questions</span>
            <h3 className="fw-bold mt-2" style={{ color: NAVY }}>Before You Ask</h3>
          </div>
          <Accordion>
            {faqs.map(([q, a], i) => (
              <Accordion.Item eventKey={String(i)} key={i}>
                <Accordion.Header>{q}</Accordion.Header>
                <Accordion.Body className="text-muted">{a}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </motion.div>

        <div style={{ height: 64 }} />
      </Container>

      <style>{`
        .social-btn { transition: transform 0.2s ease, filter 0.2s ease; }
        .social-btn:hover { transform: translateY(-2px); filter: brightness(0.96); }
        .form-control:focus, .form-select:focus {
          border-color: ${NAVY} !important;
          box-shadow: 0 0 0 3px rgba(16,43,80,0.12) !important;
        }
      `}</style>
    </motion.div>
  );
}

export default Contact;