
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../supabase";
import "./Pages.css";

function Contact() {
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: location.state?.selectedService || "",
    message: location.state?.projectName
      ? `I'm interested in a project similar to: ${location.state.projectName}. `
      : "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (form.name.trim().length < 2) {
      setStatus({
        type: "error",
        message: "Please enter your full name.",
      });
      return;
    }

    if (form.message.trim().length < 10) {
      setStatus({
        type: "error",
        message:
          "Please enter a message with at least 10 characters.",
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from("enquiries").insert([
        {
          full_name: form.name.trim(),
          email: form.email.trim(),
          service: form.service,
          message: form.message.trim(),
        },
      ]);

      if (error) {
        throw error;
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully.",
      });

      setForm({
        name: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setStatus({
        type: "error",
        message:
          "Unable to submit your enquiry right now. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inner-page contact-page">
      <section className="page-hero">
        <p className="eyebrow">CONTACT / LET'S TALK</p>

        <h1>
          Let's build something <span>together.</span>
        </h1>

        <p>
          Have an idea, a question or a project in mind?
          Tell us about it. We'd love to hear from you.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-information">
          <p className="eyebrow">GET IN TOUCH</p>

          <h2>
            Every great project starts with a <span>conversation.</span>
          </h2>

          <p>
            Share your requirements with us. We'll review your
            enquiry and explore how NOVATRIX can help.
          </p>

          <div className="contact-detail">
            <span>01</span>
            <div>
              <h3>Tell us your idea</h3>
              <p>
                Describe your project or business requirements.
              </p>
            </div>
          </div>

          <div className="contact-detail">
            <span>02</span>
            <div>
              <h3>We review your enquiry</h3>
              <p>
                We'll understand your needs and the solution you're looking for.
              </p>
            </div>
          </div>

          <div className="contact-detail">
            <span>03</span>
            <div>
              <h3>Let's move forward</h3>
              <p>
                We'll explore the next steps together.
              </p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send an Enquiry</h2>

          <p>Fill in the details below to get started.</p>

          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            minLength={2}
            maxLength={100}
            required
          />

          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="contact-service">Service Required</label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >
            <option value="">Select a service</option>
            <option value="Web Development">Web Development</option>
            <option value="AI & Machine Learning">
              AI & Machine Learning
            </option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Cloud Solutions">Cloud Solutions</option>
            <option value="Other">Other</option>
          </select>

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell us about your project or requirements..."
            value={form.message}
            onChange={handleChange}
            minLength={10}
            maxLength={2000}
            rows={6}
            required
          />

          {/* SEND BUTTON */}
          <button
            type="submit"
            className="button button-gold contact-submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Send Enquiry ↗"}
          </button>

          {/* SUCCESS OR ERROR MESSAGE */}
          {status.message && (
            <div
              className={`contact-status ${status.type}`}
              role="status"
            >
              {status.message}
            </div>
          )}

          {/* PRIVACY NOTE */}
          <small>
            Your personal information will be kept confidential
            and used only to respond to your enquiry.
          </small>
        </form>
      </section>
    </div>
  );
}

export default Contact;
