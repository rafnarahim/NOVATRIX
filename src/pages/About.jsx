
import { Link } from "react-router-dom";
import "./Pages.css";

function About() {
  return (
    <div className="inner-page">
      <section className="page-hero">
        <p className="eyebrow">GET TO KNOW US</p>
        <h1>
          About <span>NOVATRIX.</span>
        </h1>
        <p>
          We bring together technology, creativity and innovation
          to build a smarter digital future.
        </p>
      </section>

      <section className="about-page-intro">
        <div>
          <p className="eyebrow">WHO WE ARE</p>
          <h2>
            Technology with <span>purpose.</span>
          </h2>
        </div>

        <div>
          <p>
            NOVATRIX is a technology-focused company dedicated to
            helping businesses adapt, innovate and grow in an
            increasingly digital world.
          </p>

          <p>
            We explore modern technologies and transform ideas into
            practical digital experiences through web development,
            artificial intelligence, user experience design and
            cloud solutions.
          </p>

          <p>
            Our approach combines thoughtful design, technical
            excellence and a commitment to meaningful results.
          </p>
        </div>
      </section>

      <section className="about-page-vision">
        <div className="vision-card">
          <span>01 / OUR VISION</span>
          <h2>A smarter digital future.</h2>
          <p>
            To create a future where technology makes businesses
            more intelligent, connected and capable of achieving
            meaningful growth.
          </p>
        </div>

        <div className="vision-card">
          <span>02 / OUR MISSION</span>
          <h2>Innovation into action.</h2>
          <p>
            To deliver purposeful digital solutions that combine
            creativity, modern technology and practical thinking
            to address real-world challenges.
          </p>
        </div>
      </section>

      <section className="about-values-page">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT GUIDES US</p>
            <h2>Our Core Values</h2>
          </div>

          <p>
            The principles behind every idea, decision and solution
            we create.
          </p>
        </div>

        <div className="about-value-grid">
          <article>
            <span>✧</span>
            <h3>Innovation</h3>
            <p>
              We embrace new ideas and technologies to discover
              better ways of solving problems.
            </p>
          </article>

          <article>
            <span>◇</span>
            <h3>People First</h3>
            <p>
              We believe technology should serve people and
              improve their everyday experiences.
            </p>
          </article>

          <article>
            <span>↗</span>
            <h3>Growth</h3>
            <p>
              We build solutions that support progress,
              adaptability and long-term opportunities.
            </p>
          </article>

          <article>
            <span>◎</span>
            <h3>Purpose</h3>
            <p>
              We focus on creating meaningful digital experiences
              rather than technology without direction.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <p className="eyebrow">LET'S BUILD THE FUTURE</p>
        <h2>
          Have an idea worth <span>exploring?</span>
        </h2>
        <p>
          Let's discuss how technology can help bring your ideas
          to life.
        </p>

        <Link to="/contact" className="button button-gold">
          Let's Talk ↗
        </Link>
      </section>
    </div>
  );
}

export default About;
