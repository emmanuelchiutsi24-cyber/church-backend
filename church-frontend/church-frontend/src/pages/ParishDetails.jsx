import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Button, Badge } from 'react-bootstrap';
import {
  FaChurch,
  FaMapMarkerAlt,
  FaUserTie,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaUsers,
  FaChevronRight,
  FaVideo,
  FaFileAlt,
} from 'react-icons/fa';
import EventSection from '../components/parish/EventSection';
import AnnouncementList from '../components/parish/AnnouncementList';
import GallerySection from '../components/parish/GallerySection';
import DocumentSection from '../components/parish/DocumentSection';
import PodcastSection from '../components/parish/PodcastSection';

// ── Tokens ────────────────────────────────────────────────────
// Move these to a shared theme.css / theme.js later. Keeping them
// here so this file is self-contained for now.
const T = {
  pageBg: '#f9fafb',
  surface: '#ffffff',
  border: '#e5e7eb',
  borderStrong: '#d1d5db',
  text: '#111827',
  textMuted: '#6b7280',
  textBody: '#4b5563',
  accent: '#2563eb',
  accentDark: '#1d4ed8',
  accentSoft: '#eff6ff',
  accentSoftAlt: '#dbeafe',
  radiusSm: 6,
  radiusMd: 8,
  radiusLg: 12,
  shadowSoft: '0 4px 14px rgba(15, 23, 42, 0.04)',
};

const normalizeSlug = (value = '') =>
  value
    .toLowerCase()
    .replace(/\./g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const leaderMediaUrl = (url) =>
  !url ? '' : url.startsWith('http') ? url : `http://localhost:8080${url}`;

// ── Primitives ────────────────────────────────────────────────
const InfoTile = ({ icon: Icon, label, value }) => (
  <div
    style={{
      border: `1px solid ${T.border}`,
      borderRadius: T.radiusMd,
      padding: '14px 16px',
      background: T.surface,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}
  >
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 36,
        height: 36,
        borderRadius: T.radiusMd,
        background: T.accentSoft,
        color: T.accent,
        flexShrink: 0,
      }}
    >
      <Icon size={16} />
    </span>
    <div style={{ minWidth: 0 }}>
      <div
        style={{
          fontSize: 11,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: T.textMuted,
          fontWeight: 600,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 14,
          fontWeight: 500,
          color: T.text,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {value}
      </div>
    </div>
  </div>
);

const Card = ({ title, children }) => (
  <section
    style={{
      border: `1px solid ${T.border}`,
      borderRadius: T.radiusMd,
      background: T.surface,
      overflow: 'hidden',
    }}
  >
    <header
      style={{
        borderBottom: `1px solid ${T.border}`,
        padding: '12px 20px',
        fontSize: 15,
        fontWeight: 500,
        color: T.text,
      }}
    >
      {title}
    </header>
    <div style={{ padding: 20 }}>{children}</div>
  </section>
);

const LeaderRow = ({ role, name, title, photo }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: T.accentSoft,
        color: T.accent,
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {photo ? (
        <img
          src={photo}
          alt={name}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <FaUserTie size={16} />
      )}
    </span>
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, color: T.textMuted }}>{role}</div>
      <div
        style={{
          fontSize: 14,
          fontWeight: 500,
          color: T.text,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {name}
      </div>
      {title && <div style={{ fontSize: 12, color: T.textMuted }}>{title}</div>}
    </div>
  </div>
);

// ── Page ──────────────────────────────────────────────────────
const ParishDetails = () => {
  const { slug } = useParams();
  const [parish, setParish] = useState(null);
  const [parishExecutives, setParishExecutives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    window.scrollTo(0, 0);
    setLoading(true);
    setError(null);

    const fetchParish = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/parishes');
        if (!response.ok) throw new Error('Failed to fetch parishes');

        const data = await response.json();
        const targetSlug = normalizeSlug(slug);
        const foundParish = Array.isArray(data)
          ? data.find(
              (p) =>
                normalizeSlug(p.slug) === targetSlug ||
                normalizeSlug(p.name) === targetSlug,
            )
          : null;

        if (!foundParish) {
          if (active) setError('Parish not found');
          return;
        }

        let deanery = null;
        if (foundParish.deaneryId) {
          const r = await fetch(
            `http://localhost:8080/api/deaneries/${foundParish.deaneryId}`,
          );
          if (r.ok) deanery = await r.json();
        }

        let parishPriest = null;
        if (foundParish.parishPriestId) {
          const r = await fetch(
            `http://localhost:8080/api/priests/${foundParish.parishPriestId}`,
          );
          if (r.ok) parishPriest = await r.json();
        }

        let assistantPriest = null;
        if (foundParish.assistantPriestId) {
          const r = await fetch(
            `http://localhost:8080/api/priests/${foundParish.assistantPriestId}`,
          );
          if (r.ok) assistantPriest = await r.json();
        }

        if (active) {
          setParish({ ...foundParish, deanery, parishPriest, assistantPriest });
        }
      } catch (err) {
        console.error(err);
        if (active) setError('Could not load parish details.');
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchParish();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!parish?.id) return undefined;

    let active = true;
    fetch(`http://localhost:8080/api/leaders/parish/${parish.id}`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load parish executives');
        return response.json();
      })
      .then((data) => {
        if (active) setParishExecutives(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(err);
        if (active) setParishExecutives([]);
      });

    return () => {
      active = false;
    };
  }, [parish?.id]);

  // ── Loading ────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ background: T.pageBg, minHeight: '100vh' }}>
        <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}` }}>
          <Container style={{ padding: '32px 16px' }}>
            <div style={{ height: 14, width: 180, background: T.border, borderRadius: 4 }} />
            <div
              style={{
                height: 32,
                width: '60%',
                maxWidth: 420,
                background: T.border,
                borderRadius: T.radiusSm,
                marginTop: 14,
              }}
            />
            <div
              style={{
                height: 14,
                width: '40%',
                maxWidth: 260,
                background: '#f3f4f6',
                borderRadius: 4,
                marginTop: 12,
              }}
            />
          </Container>
        </div>
        <Container style={{ padding: '32px 16px' }}>
          <div
            style={{
              display: 'grid',
              gap: 16,
              gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
            }}
          >
            <div
              style={{
                height: 260,
                border: `1px solid ${T.border}`,
                borderRadius: T.radiusMd,
                background: T.surface,
              }}
            />
            <div
              style={{
                height: 260,
                border: `1px solid ${T.border}`,
                borderRadius: T.radiusMd,
                background: T.surface,
              }}
            />
          </div>
        </Container>
      </div>
    );
  }

  // ── Error ──────────────────────────────────────────────────
  if (error || !parish) {
    return (
      <Container
        style={{
          minHeight: '70vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '48px 16px',
        }}
      >
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: '#f3f4f6',
            color: T.textMuted,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FaChurch size={24} />
        </span>
        <h1 style={{ fontSize: 22, fontWeight: 500, color: T.text, marginTop: 16 }}>
          {error || 'Parish not found'}
        </h1>
        <p style={{ color: T.textMuted, fontSize: 14, marginTop: 4 }}>
          We couldn't find this parish. It may have been moved or removed.
        </p>
        <Button
          as={Link}
          to="/deaneries"
          style={{
            marginTop: 24,
            background: T.accent,
            border: 'none',
            borderRadius: T.radiusSm,
            padding: '8px 16px',
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          Back to Deaneries
        </Button>
      </Container>
    );
  }

  const parishDescription = parish.deanery
    ? `${parish.name} is part of the ${parish.deanery.name} deanery and serves the local Catholic community in ${parish.deanery.territory || 'the area'}.`
    : 'This parish is part of the Archdiocese of Harare and serves the local Catholic community.';

  const priestPhoto = leaderMediaUrl(
    parish.parishPriest?.photoUrl ||
      (parish.parishPriest?.photoFileName
        ? `/api/leaders/photos/${parish.parishPriest.photoFileName}`
        : ''),
  );

  return (
    <div style={{ background: T.pageBg, minHeight: '100vh' }}>
      {/* Slim sticky bar: breadcrumb + compact call on mobile */}
      <div
        style={{
          background: T.surface,
          borderBottom: `1px solid ${T.border}`,
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <Container
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 16px',
            gap: 12,
          }}
        >
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              color: T.textMuted,
              minWidth: 0,
            }}
          >
            <Link to="/" style={{ color: T.textMuted, textDecoration: 'none' }}>
              Home
            </Link>
            <FaChevronRight size={10} color={T.borderStrong} />
            <Link to="/deaneries" style={{ color: T.textMuted, textDecoration: 'none' }}>
              Deaneries
            </Link>
            <FaChevronRight size={10} color={T.borderStrong} />
            <span
              style={{
                color: T.text,
                fontWeight: 500,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {parish.name}
            </span>
          </nav>

          <a
            href={`tel:${parish.phone || ''}`}
            style={{
              border: `1px solid ${T.borderStrong}`,
              background: T.surface,
              color: '#374151',
              borderRadius: T.radiusSm,
              padding: '5px 12px',
              fontSize: 13,
              fontWeight: 500,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <FaPhone size={11} style={{ marginRight: 6 }} />
            Call
          </a>
        </Container>
      </div>

      {/* Hero */}
      <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <Container style={{ padding: '32px 16px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) auto',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <Badge
                style={{
                  background: T.accentSoft,
                  color: T.accentDark,
                  fontWeight: 500,
                  fontSize: 12,
                  padding: '5px 10px',
                  borderRadius: T.radiusSm,
                }}
              >
                {parish.deanery?.name || 'Deanery pending'}
              </Badge>
              <h1
                style={{
                  fontSize: 32,
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  color: T.text,
                  marginTop: 12,
                  marginBottom: 6,
                }}
              >
                {parish.name}
              </h1>
              <p
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  color: T.textMuted,
                  fontSize: 14,
                  margin: '0 0 18px',
                }}
              >
                <FaMapMarkerAlt size={13} />
                {parish.address || 'Location not provided'}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <a
                  href={`mailto:${parish.email || ''}`}
                  style={{
                    background: T.accent,
                    color: '#fff',
                    borderRadius: T.radiusSm,
                    padding: '8px 16px',
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  <FaEnvelope size={12} style={{ marginRight: 7 }} />
                  Email parish
                </a>
                <a
                  href={`tel:${parish.phone || ''}`}
                  style={{
                    border: `1px solid ${T.borderStrong}`,
                    background: T.surface,
                    color: '#374151',
                    borderRadius: T.radiusSm,
                    padding: '8px 16px',
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  <FaPhone size={12} style={{ marginRight: 7 }} />
                  Call
                </a>
              </div>
            </div>

            {priestPhoto && (
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: `1px solid ${T.border}`,
                  background: T.accentSoft,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: T.accent,
                }}
              >
                <img
                  src={priestPhoto}
                  alt={parish.parishPriest?.name || 'Parish priest'}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}
          </div>
        </Container>
      </div>

      {/* Main grid */}
      <Container style={{ padding: '24px 16px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
            gap: 16,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
            <Card title="About the parish">
              <p
                style={{
                  color: T.textBody,
                  fontSize: 15,
                  lineHeight: 1.6,
                  marginTop: 0,
                  marginBottom: 16,
                }}
              >
                {parishDescription}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 12,
                }}
              >
                <InfoTile
                  icon={FaMapMarkerAlt}
                  label="Address"
                  value={parish.address || 'Not available'}
                />
                <InfoTile
                  icon={FaCalendarAlt}
                  label="Established"
                  value={parish.yearEstablished || 'Not available'}
                />
                <InfoTile
                  icon={FaUsers}
                  label="Catholics"
                  value={
                    parish.catholicCount == null
                      ? 'Not available'
                      : parish.catholicCount
                  }
                />
              </div>
            </Card>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
            <Card title="Leadership">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <LeaderRow
                  role="Parish priest"
                  name={parish.parishPriest?.name || 'Not assigned'}
                  title={parish.parishPriest?.title}
                  photo={priestPhoto}
                />
                {parish.assistantPriest && (
                  <LeaderRow
                    role="Assistant priest"
                    name={parish.assistantPriest.name}
                    title={parish.assistantPriest.title}
                    photo={leaderMediaUrl(
                      parish.assistantPriest.photoUrl ||
                        (parish.assistantPriest.photoFileName
                          ? `/api/leaders/photos/${parish.assistantPriest.photoFileName}`
                          : ''),
                    )}
                  />
                )}
              </div>
            </Card>

            <Card title="Contact">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a
                  href={`tel:${parish.phone || ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: T.accentDark,
                    fontSize: 14,
                    textDecoration: 'none',
                  }}
                >
                  <FaPhone size={13} />
                  {parish.phone || 'Phone not available'}
                </a>
                <a
                  href={`mailto:${parish.email || ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: T.accentDark,
                    fontSize: 14,
                    textDecoration: 'none',
                    wordBreak: 'break-all',
                  }}
                >
                  <FaEnvelope size={13} style={{ flexShrink: 0 }} />
                  {parish.email || 'Email not available'}
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Container>

      {/* Content sections */}
      <Container style={{ paddingBottom: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section
            aria-labelledby="parish-executive-title"
            style={{
              border: `1px solid ${T.border}`,
              borderRadius: T.radiusLg,
              background: T.surface,
              padding: 24,
              boxShadow: T.shadowSoft,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 16,
                flexWrap: 'wrap',
                marginBottom: 20,
              }}
            >
              <div>
                <div
                  style={{
                    color: T.accent,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: 5,
                  }}
                >
                  Serving our community
                </div>
                <h2
                  id="parish-executive-title"
                  style={{ color: T.text, fontSize: 24, fontWeight: 600, margin: 0 }}
                >
                  Parish Executive
                </h2>
                <p style={{ color: T.textMuted, fontSize: 14, margin: '6px 0 0' }}>
                  Meet the people supporting the life and ministries of {parish.name}.
                </p>
              </div>
              <span
                style={{
                  background: T.accentSoft,
                  borderRadius: 20,
                  color: T.accentDark,
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '6px 12px',
                }}
              >
                {parishExecutives.length}{' '}
                {parishExecutives.length === 1 ? 'Member' : 'Members'}
              </span>
            </div>

            {parishExecutives.length === 0 ? (
              <div
                style={{
                  border: `1px dashed ${T.borderStrong}`,
                  borderRadius: 10,
                  color: T.textMuted,
                  padding: '28px 16px',
                  textAlign: 'center',
                  fontSize: 14,
                }}
              >
                Parish executive members will appear here when published.
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: 16,
                }}
              >
                {parishExecutives.map((executive) => {
                  const photo = leaderMediaUrl(
                    executive.photoUrl ||
                      (executive.photoFileName
                        ? `/api/leaders/photos/${executive.photoFileName}`
                        : ''),
                  );

                  return (
                    <article
                      key={executive.id}
                      style={{
                        border: `1px solid ${T.border}`,
                        borderRadius: 10,
                        overflow: 'hidden',
                        background: T.surface,
                      }}
                    >
                      <div
                        style={{
                          height: 190,
                          background: `linear-gradient(135deg, ${T.accentSoft}, ${T.accentSoftAlt})`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#60a5fa',
                          position: 'relative',
                        }}
                      >
                        <FaUserTie size={52} />
                        {photo && (
                          <img
                            src={photo}
                            alt={executive.name}
                            onError={(event) => {
                              event.currentTarget.style.display = 'none';
                            }}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                        )}
                      </div>
                      <div style={{ padding: 18 }}>
                        <span
                          style={{
                            display: 'inline-block',
                            background: T.accentSoft,
                            borderRadius: 20,
                            color: T.accentDark,
                            fontSize: 11,
                            fontWeight: 600,
                            padding: '5px 10px',
                            marginBottom: 10,
                          }}
                        >
                          {executive.role || 'Parish Executive'}
                        </span>
                        <h3
                          style={{
                            color: T.text,
                            fontSize: 18,
                            fontWeight: 600,
                            margin: '0 0 6px',
                          }}
                        >
                          {executive.name}
                        </h3>
                        {executive.deanery && (
                          <p style={{ color: T.textMuted, fontSize: 13, margin: '0 0 10px' }}>
                            {executive.deanery}
                          </p>
                        )}
                        {executive.bio && (
                          <p
                            style={{
                              color: T.textBody,
                              fontSize: 13,
                              lineHeight: 1.6,
                              margin: '0 0 10px',
                            }}
                          >
                            {executive.bio}
                          </p>
                        )}
                        {executive.sermonTitle && (
                          <p
                            style={{
                              color: T.accentDark,
                              fontSize: 13,
                              fontWeight: 600,
                              margin: '0 0 10px',
                            }}
                          >
                            <FaFileAlt style={{ marginRight: 6 }} />
                            {executive.sermonTitle}
                          </p>
                        )}
                        {executive.videoUrl && (
                          <a
                            href={leaderMediaUrl(executive.videoUrl)}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              color: T.accentDark,
                              fontSize: 13,
                              fontWeight: 600,
                              textDecoration: 'none',
                            }}
                          >
                            <FaVideo style={{ marginRight: 6 }} />
                            Watch video
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
          <EventSection parishId={parish.id} />
          <AnnouncementList />
          <GallerySection />
          <DocumentSection key={parish.id} parishId={parish.id} />
          <PodcastSection />
        </div>
      </Container>
    </div>
  );
};

export default ParishDetails;