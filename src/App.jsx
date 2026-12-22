
import { useState } from "react";
import { supabase } from "./supabase";
import Chatbot from "./Chatbot";
import "./App.css";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites designed to help businesses grow.",
    symbol: "⌘",
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions that transform business data into meaningful decisions.",
    symbol: "✳",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Thoughtful digital experiences combining elegant design with effortless usability.",
    symbol: "◇",
  },
  {
    number: "04",
    title: "Cloud Solutions",
    description:
      "Scalable and reliable cloud technologies for modern business operations.",
    symbol: "☁",
  },
];

const projects = [
  {
    number: "01",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Smart Support AI",
    description:
      "An AI-powered customer support concept designed to answer questions, guide visitors and improve customer interactions.",
    technologies: ["React", "AI", "Supabase"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    type: "Concept Project",
  },
  {
    number: "02",
    category: "WEB DEVELOPMENT",
    title: "Digital Business Platform",
    description:
      "A modern corporate website concept focused on responsive layouts, elegant design and a smooth user experience.",
    technologies: ["React", "JavaScript", "CSS"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    type: "Concept Project",
  },
  {
    number: "03",
    category: "DATA ANALYTICS",
    title: "Customer Insights",
    description:
      "A data analytics dashboard concept that helps businesses understand customer behaviour and identify potential churn.",
    technologies: ["Python", "Machine Learning", "Dashboard"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    type: "Concept Project",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const { error: dbError } = await supabase
        .from("enquiries")
        .insert([
          {
            full_name: form.name.trim(),
            email: form.email.trim(),
            service: form.service,
            message: form.message.trim(),
          },
        ]);

      if (dbError) throw dbError;

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error("Enquiry submission error:", err);

      setError(
        "We couldn't submit your enquiry. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="website">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span>
            NOVATRIX<span className="brand-dot">.</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#projects" onClick={closeMenu}>Portfolio</a>

          <a
            href="#contact"
            className="nav-contact"
            onClick={closeMenu}
          >
            Let's Talk ↗
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              INNOVATION · TECHNOLOGY · GROWTH
            </p>

            <h1>
              Building a
              <br />
              <span>Smarter Digital</span>
              <br />
              Future.
            </h1>

            <p className="hero-description">
              We empower businesses through intelligent technology,
              purposeful design and innovative digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="button button-gold">
                Explore Our Services ↗
              </a>

              <a href="#about" className="button button-outline-light">
                Discover NOVATRIX
              </a>
            </div>
          </div>

          <div className="hero-caption">
            <span>01 / 03</span>
            <span>Technology that moves business forward</span>
          </div>
        </section>

        {/* COMPANY VALUES */}
        <section className="values-section">
          <div className="values-intro">
            <p className="eyebrow">OUR APPROACH</p>

            <h2>
              A vision beyond
              <br /> technology.
            </h2>

            <p>
              We believe great technology should create meaningful
              opportunities for people and businesses.
            </p>
          </div>

          <div className="value-item">
            <span className="value-icon">✧</span>
            <h3>Innovation</h3>
            <p>Ideas transformed into intelligent solutions.</p>
          </div>

          <div className="value-item">
            <span className="value-icon">◇</span>
            <h3>People First</h3>
            <p>Technology designed around real human needs.</p>
          </div>

          <div className="value-item">
            <span className="value-icon">↗</span>
            <h3>Growth</h3>
            <p>Building digital foundations for the future.</p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="Modern professional technology workspace"
            />

            <div className="image-label">
              <span>DESIGNED FOR TOMORROW</span>
              <span>EST. 2026</span>
            </div>
          </div>

          <div className="about-content">
            <p className="eyebrow">ABOUT NOVATRIX</p>

            <h2>
              Technology with
              <span> purpose.</span>
            </h2>

            <p>
              NOVATRIX is a forward-thinking technology company focused
              on helping businesses navigate the digital world.
            </p>

            <p>
              From developing powerful web platforms to exploring the
              possibilities of artificial intelligence, we bring together
              creativity, technology and strategic thinking.
            </p>

            <a href="#contact" className="text-link">
              Let's build something meaningful ↗
            </a>

            <div className="about-stats">
              <div>
                <strong>01</strong>
                <span>Innovation first</span>
              </div>

              <div>
                <strong>02</strong>
                <span>People focused</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Future ready</span>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHAT WE DO</p>
              <h2>Our Expertise</h2>
            </div>

            <p>
              Digital capabilities designed to solve challenges,
              create value and move your business forward.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-symbol">
                    {service.symbol}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href="#contact"
                  aria-label={`Enquire about ${service.title}`}
                >
                  Discuss this service <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* FEATURED PROJECTS / PORTFOLIO */}
        <section className="portfolio-section" id="projects">
          <div className="section-heading portfolio-heading">
            <div>
              <p className="eyebrow">OUR SELECTED WORK</p>
              <h2>Featured Projects</h2>
            </div>

            <p>
              Exploring the possibilities of technology through
              intelligent ideas, thoughtful design and digital solutions.
            </p>
          </div>

          <div className="portfolio-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />

                  <span className="project-type">
                    {project.type}
                  </span>
                </div>

                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="project-link"
                    aria-label={`Discuss a project like ${project.title}`}
                  >
                    Discuss a Similar Project <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-bottom">
            <p>
              Have an idea for a project? Let's create something meaningful.
            </p>

            <a href="#contact" className="text-link">
              Start a project with us ↗
            </a>
          </div>
        </section>

        {/* FEATURE SECTION */}
        <section className="feature-section">
          <div className="feature-image">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85"
              alt="Technology team collaborating"
            />
          </div>

          <div className="feature-content">
            <p className="eyebrow">THE NOVATRIX DIFFERENCE</p>

            <h2>
              Where ideas meet
              <span> intelligent execution.</span>
            </h2>

            <p>
              We combine modern technology, thoughtful design and
              a forward-looking mindset to create digital solutions
              that make a difference.
            </p>

            <a href="#contact" className="button button-gold">
              Start a Conversation ↗
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="contact-info">
            <p className="eyebrow">LET'S CONNECT</p>

            <h2>
              Have an idea?
              <span> Let's make it happen.</span>
            </h2>

            <p>
              Tell us about your project, your goals or the challenges
              you want to solve. We'd love to hear from you.
            </p>

            <div className="contact-detail">
              <span>01</span>

              <div>
                <strong>Our approach</strong>
                <p>Understand. Create. Innovate.</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>02</span>

              <div>
                <strong>Our commitment</strong>
                <p>Meaningful digital experiences.</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send an enquiry</h3>

            <p>
              Fill in the details below and we'll be in touch.
            </p>

            <label htmlFor="name">Full Name</label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              minLength="2"
              maxLength="100"
              required
            />

            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="service">
              Service Interested In
            </label>

            <select
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>

              {services.map((service) => (
                <option key={service.number} value={service.title}>
                  {service.title}
                </option>
              ))}

              <option value="Other">Other</option>
            </select>

            <label htmlFor="message">Your Message</label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={handleChange}
              minLength="10"
              maxLength="2000"
              rows="4"
              required
            />

            <button
              type="submit"
              className="button button-navy submit-button"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Enquiry ↗"}
            </button>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            {submitted && (
              <p className="form-success" role="status">
                Thank you! Your enquiry has been submitted successfully.
              </p>
            )}
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand footer-logo">
              <span className="brand-mark">N</span>
              <span>
                NOVATRIX<span className="brand-dot">.</span>
              </span>
            </a>

            <p>
              Shaping a smarter digital future through technology,
              innovation and purposeful design.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Portfolio</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Our Services</h4>
            <a href="#services">Web Development</a>
            <a href="#services">Artificial Intelligence</a>
            <a href="#services">UI/UX Design</a>
            <a href="#services">Cloud Solutions</a>
          </div>

          <div className="footer-cta">
            <p>Have a project in mind?</p>
            <a href="#contact">Let's talk ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 NOVATRIX. All rights reserved.</span>

          <span>Designed with purpose. Built for the future.</span>

          <a href="/admin" className="admin-access">
            <span>♙</span> Administrator Access
          </a>
        </div>
      </footer>

      {/* NOVATRIX AI CHATBOT */}
      <Chatbot />
    </div>
  );
}

export default App;
