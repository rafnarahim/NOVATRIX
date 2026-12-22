
import { Link } from "react-router-dom";
import "./Pages.css";

const services = [
  {
    number: "01",
    symbol: "⌘",
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites and web applications designed to strengthen your digital presence.",
    features: [
      "Corporate Websites",
      "Web Applications",
      "E-commerce Solutions",
      "Responsive Development",
    ],
    path: "/services/web-development",
  },
  {
    number: "02",
    symbol: "✳",
    title: "AI & Machine Learning",
    description:
      "Intelligent technology solutions that help businesses automate processes, analyse information and make smarter decisions.",
    features: [
      "Machine Learning Solutions",
      "AI-powered Applications",
      "Predictive Analytics",
      "Intelligent Automation",
    ],
    path: "/services/ai-ml",
  },
  {
    number: "03",
    symbol: "◇",
    title: "UI/UX Design",
    description:
      "Thoughtful and intuitive digital experiences that combine visual elegance with effortless usability.",
    features: [
      "Website Design",
      "Mobile App Design",
      "User Experience Research",
      "Prototyping & Wireframing",
    ],
    path: "/services/ui-ux-design",
  },
  {
    number: "04",
    symbol: "☁",
    title: "Cloud Solutions",
    description:
      "Scalable and reliable cloud technologies that support modern business operations and digital transformation.",
    features: [
      "Cloud Infrastructure",
      "Cloud Deployment",
      "Database Solutions",
      "Cloud Integration",
    ],
    path: "/services/cloud-solutions",
  },
];

function Services() {
  return (
    <div className="inner-page">
      <section className="page-hero">
        <p className="eyebrow">OUR EXPERTISE</p>

        <h1>
          Solutions for a <span>Digital World.</span>
        </h1>

        <p>
          Discover technology services designed to solve challenges,
          create opportunities and move your business forward.
        </p>
      </section>

      <section className="services-page-intro">
        <p className="eyebrow">WHAT WE OFFER</p>

        <h2>
          Technology that <span>creates possibilities.</span>
        </h2>

        <p>
          From building digital platforms to developing intelligent
          systems, we bring ideas to life through modern technology,
          creativity and purposeful execution.
        </p>
      </section>

      <section className="services-page-grid">
        {services.map((service) => (
          <article className="services-page-card" key={service.number}>
            <div className="services-page-card-top">
              <span>{service.number}</span>
              <span className="services-page-symbol">
                {service.symbol}
              </span>
            </div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <ul>
              {service.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <Link to={service.path} className="text-link">
              Explore this service ↗
            </Link>
          </article>
        ))}
      </section>

      <section className="about-cta">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's turn your <span>idea into reality.</span>
        </h2>

        <p>
          Tell us what you're planning. We'd love to explore
          the possibilities with you.
        </p>

        <Link to="/contact" className="button button-gold">
          Discuss Your Project ↗
        </Link>
      </section>
    </div>
  );
}

export default Services;
