import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "./Home.css";

const heroSlides = [
  {
    img: "https://restaurantindia.s3.ap-south-1.amazonaws.com/s3fs-public/content9434.jpg",
    tag: "Artisan Coffee",
    title: "Crafted With\nPassion",
  },
  {
    img: "https://s3.ap-south-1.amazonaws.com/images.woodenstreet.de/image/data/blog-images/cafe-interior-design/cafe-design.jpg",
    tag: "Premium Blends",
    title: "Every Sip\nTells a Story",
  },
  {
    img: "https://i.pinimg.com/236x/31/88/8f/31888fee8084425c61fa6e7f5a315891.jpg",
    tag: "Signature Brews",
    title: "Where Moments\nBecome Memories",
  },
];

const coffeeCards = [
  {
    img: "data:image/jpeg;base64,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",
    name: "Caramel Latte",
    desc: "Rich espresso with silky caramel sweetness",
    price: "₹220",
    badge: "Bestseller",
  },
  {
    img: "data:image/jpeg;base64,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",
    name: "Cappuccino",
    desc: "Classic Italian perfection in every cup",
    price: "₹180",
    badge: "Classic",
  },
  {
    img: "data:image/jpeg;base64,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",
    name: "Iced Cold Brew",
    desc: "Slow-steeped for a smooth, bold finish",
    price: "₹200",
    badge: "New",
  },
  {
    img: "https://thewoodenskillet.com/wp-content/uploads/2020/05/coffee-smoothie-8.jpg",
    name: "Cold coffee",
    desc: "Stay grounded, stay cold. ",
    price: "₹150",
    badge: "New",
  },
];

const stats = [
  { value: "50+", label: "Signature Blends" },
  { value: "12K+", label: "Happy Customers" },
  { value: "5★", label: "Average Rating" },
  { value: "4", label: "Years of Craft" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);
  const [sigRef, sigInView] = useInView();
  const [aboutRef, aboutInView] = useInView();
  const [statsRef, statsInView] = useInView();
  const [expRef, expInView] = useInView();

  useEffect(() => {
    const t = setInterval(() => {
      setPrevSlide(current);
      setCurrent((p) => (p + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(t);
  }, [current]);

  const goTo = (i) => {
    setPrevSlide(current);
    setCurrent(i);
  };

  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-slides">
          {heroSlides.map((s, i) => (
            <div
              key={i}
              className={`h-slide ${i === current ? "active" : ""} ${i === prevSlide ? "leaving" : ""}`}
              style={{ backgroundImage: `url(${s.img})` }}
            />
          ))}
        </div>

        <div className="hero-gradient" />

        <div className="hero-content">
          <div className="hero-tag animate-fade-up" key={`tag-${current}`}>
            <span className="dot" /> {heroSlides[current].tag}
          </div>

          <h1 className="hero-title animate-fade-up delay-1" key={`title-${current}`}>
            {heroSlides[current].title.split("\n").map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))}
          </h1>

          <p className="hero-sub animate-fade-up delay-2" key={`sub-${current}`}>
            Experience the art of exceptional coffee in an atmosphere of refined elegance.
          </p>

          <div className="hero-actions animate-fade-up delay-3" key={`btn-${current}`}>
            <button className="btn-gold" onClick={() => navigate("/menu")}>
              Explore Menu
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className="btn-ghost" onClick={() => navigate("/contact")}>
              Reserve a Table
            </button>
          </div>
        </div>

        {/* Slide dots */}
        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <div className="scroll-hint">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="stats-strip" ref={statsRef}>
        {stats.map((s, i) => (
          <div
            key={i}
            className={`stat-item ${statsInView ? "visible" : ""}`}
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── SIGNATURE COLLECTION ── */}
      <section className="signature" ref={sigRef}>
        <div className={`sig-header ${sigInView ? "visible" : ""}`}>
          <div>
            <span className="eyebrow">Handcrafted Coffee</span>
            <h2 className="section-title">Signature Collection</h2>
          </div>
          <button className="btn-outline-dark" onClick={() => navigate("/menu")}>
            View Full Menu →
          </button>
        </div>

        <div className="cards-grid">
          {coffeeCards.map((c, i) => (
            <div
              key={i}
              className={`coffee-card ${sigInView ? "visible" : ""}`}
              style={{ transitionDelay: `${0.15 + i * 0.15}s` }}
            >
              <div className="card-img-wrap">
                <img src={c.img} alt={c.name} />
                <span className="card-badge">{c.badge}</span>
                <div className="card-img-overlay" />
              </div>
              <div className="card-body">
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
                <div className="card-footer">
                  <span className="card-price">{c.price}</span>
                  <button className="card-btn" onClick={() => navigate("/menu")}>
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCE STRIP ── */}
      <section className="experience-strip" ref={expRef}>
        <div className="exp-bg" />
        <div className={`exp-content ${expInView ? "visible" : ""}`}>
          <span className="eyebrow light">The Bean & Bloom Way</span>
          <h2 className="exp-title">More Than Just Coffee</h2>
          <p className="exp-sub">
            From farm-to-cup sourcing to latte art that rivals fine painting —
            every detail is intentional.
          </p>
          <div className="exp-features">
            {[
              { icon: "🌿", label: "Ethically Sourced" },
              { icon: "☕", label: "Expert Roasting" },
              { icon: "✨", label: "Latte Art" },
              { icon: "🏡", label: "Cozy Ambiance" },
            ].map((f, i) => (
              <div key={i} className="exp-feature" style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
                <span className="exp-icon">{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about" ref={aboutRef}>
        <div className={`about-img-col ${aboutInView ? "visible" : ""}`}>
          <div className="about-img-frame">
            <img src="https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/ux1p3qeanmx1wmzd9hwf" alt="Cafe Interior" />
            <div className="about-img-accent" />
          </div>
          <div className="about-float-card">
            <span className="float-icon">☕</span>
            <div>
              <strong>Open Daily</strong>
              <p>7 AM – 10 PM</p>
            </div>
          </div>
        </div>

        <div className={`about-text-col ${aboutInView ? "visible" : ""}`}>
          <span className="eyebrow">Our Story</span>
          <h2 className="section-title">Where Passion<br />Meets Coffee</h2>
          <p className="about-para">
            At Bean & Bloom, we believe coffee is an art form. Every bean is
            carefully sourced from sustainable farms and brewed with precision
            by our passionate baristas.
          </p>
          <p className="about-para">
            Our space is designed to be your third place — between home and
            work — where great coffee and great company come together.
          </p>
          <button className="btn-gold" onClick={() => navigate("/our-story")}>
            Discover Our Story
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="cta-bg" />
        <div className="cta-content">
          <span className="eyebrow light">Limited Seats Available</span>
          <h2 className="cta-title">Reserve Your Table Today</h2>
          <p className="cta-sub">Join us for an unforgettable coffee experience.</p>
          <button className="btn-gold large" onClick={() => navigate("/contact")}>
            Book a Table →
          </button>
        </div>
      </section>

    </div>
  );
}

export default Home;
