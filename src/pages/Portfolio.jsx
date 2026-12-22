
import { Link } from "react-router-dom";
import "./Pages.css";

const projects = [
  {
    number: "01",
    title: "Smart Support AI",
    category: "AI-Powered Application",
    description:
      "An intelligent support platform concept designed to improve customer interactions through AI-powered assistance.",
    technologies: ["React", "AI", "Supabase"],
    symbol: "✳",
  },
  {
    number: "02",
    title: "Digital Business Platform",
    category: "Web Development",
    description:
      "A modern digital platform concept designed to help businesses present their services and connect with customers.",
    technologies: ["React", "JavaScript", "CSS"],
    symbol: "⌘",
  },
  {
    number: "03",
    title: "Customer Insights",
    category: "Machine Learning",
    description:
      "A machine learning project concept focused on analysing customer data and discovering useful business insights.",
    technologies: ["Python", "Machine Learning", "Dashboard"],
    symbol: "◇",
  },
];

function Portfolio() {
  return (
    <div className="inner-page portfolio-page">
      <section className="page-hero">
        <p className="eyebrow">OUR WORK / PORTFOLIO</p>
        <h1>
          Ideas into <span>digital experiences.</span>
        </h1>
        <p>
          Explore selected projects and concepts that reflect
          our approach to technology, creativity and innovation.
        </p>
      </section>

      <section className="portfolio-intro">
        <p className="eyebrow">FEATURED PROJECTS</p>
        <h2>Innovation in Practice.</h2>
        <p>
          Every project begins with an idea. Here are some of
          the digital solutions and concepts we are exploring.
        </p>
      </section>

      <section className="portfolio-grid">
        {projects.map((project) => (
          <article className="portfolio-card" key={project.number}>
            <div className="portfolio-visual">
              <span className="portfolio-project-number">
                {project.number}
              </span>
              <span className="portfolio-symbol">
                {project.symbol}
              </span>
              <span className="portfolio-concept">
                CONCEPT PROJECT
              </span>
            </div>

            <div className="portfolio-card-content">
              <p className="eyebrow">{project.category}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="portfolio-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <Link
                to="/contact"
                className="text-link"
                state={{ projectName: project.title }}
              >
                Discuss a Similar Project ↗
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="about-cta">
        <p className="eyebrow">HAVE AN IDEA?</p>
        <h2>
          Let's create something <span>meaningful.</span>
        </h2>
        <p>
          Have a project in mind? We'd love to hear about it.
        </p>
        <Link to="/contact" className="button button-gold">
          Start a Conversation ↗
        </Link>
      </section>
    </div>
  );
}

export default Portfolio;
