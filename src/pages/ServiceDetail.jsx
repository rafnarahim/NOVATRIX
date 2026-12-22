
import { Link, useParams } from "react-router-dom";
import "./Pages.css";

const serviceDetails = {
  "web-development": {
    number: "01",
    title: "Web Development",
    subtitle: "Building digital experiences that move businesses forward.",
    description:
      "We create modern, responsive and high-performance websites and web applications that help businesses establish a strong digital presence.",
    symbol: "⌘",
    features: [
      {
        title: "Corporate Websites",
        description:
          "Professional websites that communicate your brand identity and build trust with your audience.",
      },
      {
        title: "Web Applications",
        description:
          "Interactive web applications designed around your business requirements.",
      },
      {
        title: "E-commerce Solutions",
        description:
          "Online shopping experiences that make it easier for businesses to reach customers.",
      },
      {
        title: "Responsive Development",
        description:
          "Websites that adapt smoothly to desktop, tablet and mobile devices.",
      },
    ],
  },

  "ai-ml": {
    number: "02",
    title: "AI & Machine Learning",
    subtitle: "Transforming information into intelligent possibilities.",
    description:
      "We explore artificial intelligence and machine learning to develop solutions that help businesses understand data, automate processes and make informed decisions.",
    symbol: "✳",
    features: [
      {
        title: "Machine Learning",
        description:
          "Predictive models that discover patterns and support data-driven decisions.",
      },
      {
        title: "AI Applications",
        description:
          "Intelligent applications designed to improve customer and business experiences.",
      },
      {
        title: "Predictive Analytics",
        description:
          "Use historical data to identify trends and anticipate potential outcomes.",
      },
      {
        title: "Intelligent Automation",
        description:
          "Explore ways to simplify repetitive tasks through AI-powered workflows.",
      },
    ],
  },

  "ui-ux-design": {
    number: "03",
    title: "UI/UX Design",
    subtitle: "Creating experiences people enjoy using.",
    description:
      "We combine visual creativity with user-centred thinking to create digital interfaces that are attractive, intuitive and easy to navigate.",
    symbol: "◇",
    features: [
      {
        title: "Website Design",
        description:
          "Elegant and consistent website interfaces that reflect your brand.",
      },
      {
        title: "Mobile App Design",
        description:
          "Intuitive mobile experiences designed for everyday use.",
      },
      {
        title: "User Experience",
        description:
          "Thoughtful user journeys that make digital products easier to understand.",
      },
      {
        title: "Prototyping",
        description:
          "Interactive prototypes and wireframes to explore ideas before development.",
      },
    ],
  },

  "cloud-solutions": {
    number: "04",
    title: "Cloud Solutions",
    subtitle: "Building reliable foundations for digital growth.",
    description:
      "We explore modern cloud technologies that help businesses build scalable, accessible and reliable digital systems.",
    symbol: "☁",
    features: [
      {
        title: "Cloud Infrastructure",
        description:
          "Cloud environments designed around application and business requirements.",
      },
      {
        title: "Cloud Deployment",
        description:
          "Deploy applications and services to suitable cloud platforms.",
      },
      {
        title: "Database Solutions",
        description:
          "Organise and manage application data using modern database technologies.",
      },
      {
        title: "Cloud Integration",
        description:
          "Connect digital applications and services to create smoother workflows.",
      },
    ],
  },
};

function ServiceDetail() {
  const { serviceId } = useParams();
  const service = serviceDetails[serviceId];

  if (!service) {
    return (
      <div className="inner-page">
        <section className="page-hero">
          <p className="eyebrow">SERVICE NOT FOUND</p>
          <h1>Page not available.</h1>
          <Link to="/services" className="button button-gold">
            Explore Our Services
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="inner-page">
      <section className="page-hero service-detail-hero">
        <p className="eyebrow">
          OUR SERVICES / {service.number}
        </p>

        <div className="service-detail-symbol">
          {service.symbol}
        </div>

        <h1>{service.title}</h1>

        <p>{service.subtitle}</p>
      </section>

      <section className="service-detail-intro">
        <div>
          <p className="eyebrow">WHAT WE DO</p>
          <h2>
            Technology designed with <span>purpose.</span>
          </h2>
        </div>

        <p>{service.description}</p>
      </section>

      <section className="service-detail-features">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR CAPABILITIES</p>
            <h2>What We Offer</h2>
          </div>

          <p>
            Explore the capabilities and solutions available
            within this service.
          </p>
        </div>

        <div className="service-detail-grid">
          {service.features.map((feature, index) => (
            <article key={feature.title}>
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <p className="eyebrow">LET'S WORK TOGETHER</p>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p>
          Tell us about your requirements and let's explore
          how we can help.
        </p>

        <Link
          to="/contact"
          state={{ selectedService: service.title }}
          className="button button-gold"
        >
          Enquire About This Service ↗
        </Link>
      </section>

      <div className="service-back-link">
        <Link to="/services" className="text-link">
          ← Back to all services
        </Link>
      </div>
    </div>
  );
}

export default ServiceDetail;
