
import { Link } from "react-router-dom";
import "../App.css";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites designed to help businesses grow.",
    symbol: "⌘",
    path: "/services/web-development",
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions that transform business data into meaningful decisions.",
    symbol: "✳",
    path: "/services/ai-ml",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Thoughtful digital experiences combining elegant design with effortless usability.",
    symbol: "◇",
    path: "/services/ui-ux-design",
  },
  {
    number: "04",
    title: "Cloud Solutions",
    description:
      "Scalable and reliable cloud technologies for modern business operations.",
    symbol: "☁",
    path: "/services/cloud-solutions",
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

function Home() {
  return (
    <div className="website">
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
              <Link to="/services" className="button button-gold">
                Explore Our Services ↗
              </Link>

              <Link to="/about" className="button button-outline-light">
                Discover NOVATRIX
              </Link>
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

        {/* ABOUT PREVIEW */}
        <section className="about-section">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="Modern professional technology workspace"
              loading="lazy"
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

            <Link to="/about" className="text-link">
              Discover more about us ↗
            </Link>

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

        {/* SERVICES PREVIEW */}
        <section className="services-section">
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

                <Link to={service.path}>
                  Explore service <span>↗</span>
                </Link>
              </article>
            ))}
          </div>

          <div className="portfolio-bottom">
            <Link to="/services" className="text-link">
              Explore all our services ↗
            </Link>
          </div>
        </section>

        {/* FEATURED PROJECTS PREVIEW */}
        <section className="portfolio-section">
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

                  <Link to="/contact" className="project-link">
                    Discuss a Similar Project <span>↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-bottom">
            <p>
              Have an idea for a project? Let's create something meaningful.
            </p>

            <Link to="/portfolio" className="text-link">
              View all projects ↗
            </Link>
          </div>
        </section>

        {/* FEATURE SECTION */}
        <section className="feature-section">
          <div className="feature-image">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85"
              alt="Technology team collaborating"
              loading="lazy"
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

            <Link to="/contact" className="button button-gold">
              Start a Conversation ↗
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
