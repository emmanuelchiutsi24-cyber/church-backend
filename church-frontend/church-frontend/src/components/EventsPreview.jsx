
import { useState } from "react";
import { Link } from "react-router-dom";

function EventsPreview() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const events = [
    {
      title: "Youth Gathering",
      date: "Every Friday",
      desc: "Weekly fellowship, prayer, and worship.",
      icon: "🙏",
    },
    {
      title: "Parish Celebration",
      date: "Monthly",
      desc: "Community worship, sharing, and fellowship.",
      icon: "⛪",
    },
    {
      title: "Annual Convention",
      date: "Coming Soon",
      desc: "Youth conference, retreat, and leadership training.",
      icon: "🌟",
    },
    {
      title: "Bible Study",
      date: "Every Wednesday",
      desc: "Deepening our faith through scripture and discussion.",
      icon: "📖",
    },
    {
      title: "Youth Choir",
      date: "Saturdays",
      desc: "Singing praises to the Lord through music.",
      icon: "🎵",
    },
    {
      title: "Community Outreach",
      date: "Monthly",
      desc: "Serving our community with love and compassion.",
      icon: "🤝",
    },
  ];

  const eventsPerSlide = 3;
  const totalSlides = Math.ceil(events.length / eventsPerSlide);

  const visibleEvents = events.slice(
    currentSlide * eventsPerSlide,
    currentSlide * eventsPerSlide + eventsPerSlide
  );

  const previousSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? totalSlides - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === totalSlides - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="events-preview">
      <div className="container">

        {/* Section Heading */}
        <div className="section-header">
          <span className="eyebrow">What's happening</span>

          <h2 className="section-title">
            Upcoming <span className="accent">Events</span>
          </h2>

          <p className="section-blurb">
            Join us in our faith-filled activities.
          </p>

          <div className="gold-divider"></div>
        </div>

        {/* Events */}
        <div className="events-carousel">
          <div className="row g-3">
            {visibleEvents.map((event) => (
              <div className="col-md-4" key={event.title}>
                <div className="event-card">

                  <div className="event-icon">
                    {event.icon}
                  </div>

                  <span className="event-badge">
                    {event.date}
                  </span>

                  <h6>{event.title}</h6>

                  <p>{event.desc}</p>

                  <Link
                    to="/events"
                    className="event-btn"
                  >
                    Learn More →
                  </Link>

                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="d-flex justify-content-center align-items-center gap-3 mt-4">

            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={previousSlide}
              aria-label="Previous events"
            >
              ← Previous
            </button>

            <div className="carousel-dots">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  className={index === currentSlide ? "active" : ""}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === currentSlide ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={nextSlide}
              aria-label="Next events"
            >
              Next →
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}

export default EventsPreview;
