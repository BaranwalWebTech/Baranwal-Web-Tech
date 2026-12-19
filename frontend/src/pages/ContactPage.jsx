
import { useState } from "react";
import { Helmet } from "react-helmet-async";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const whatsappNumber = "919321324984";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus({
      type: "",
      message: "",
    });

    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!apiUrl) {
        throw new Error(
          "Backend URL is not configured. Please check your frontend .env file."
        );
      }

      const response = await fetch(
        `${apiUrl.replace(/\/+$/, "")}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            subject: formData.service,
            message: formData.message.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit your inquiry."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your inquiry has been received successfully. We will get back to you soon!",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Baranwal Web & Tech</title>
        <meta
          name="description"
          content="Contact Baranwal Web & Tech in Mumbai for professional website development, e-commerce websites, custom web applications, website redesign and SEO services. Discuss your project with us today!"
        />
      </Helmet>

      <style>{`
        .contact-page {
          width: 100%;
          min-height: 100vh;
          background: #030c1d;
          color: #ffffff;
          padding: 35px 7% 80px;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
          overflow: hidden;
        }

        .contact-heading {
          text-align: center;
          max-width: 750px;
          margin: 0 auto 45px;
        }

        .contact-heading span {
          color: #00aeff;
          font-size: 14px;
          font-weight: bold;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .contact-heading h1 {
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.15;
          margin: 15px 0;
        }

        .contact-heading h1 strong {
          color: #00aeff;
        }

        .contact-heading p {
          color: #b8c5d8;
          line-height: 1.8;
          font-size: 16px;
          margin: 0;
        }

        .contact-container {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 30px;
          align-items: stretch;
        }

        .contact-info,
        .contact-form {
          min-width: 0;
          background: #09172d;
          border: 1px solid rgba(0,174,255,0.2);
          border-radius: 18px;
          padding: 32px;
          box-sizing: border-box;
        }

        .contact-info h2,
        .contact-form h2 {
          font-size: 25px;
          margin: 0 0 15px;
        }

        .contact-info > p,
        .contact-form > p {
          color: #aebdd1;
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .contact-detail {
          display: flex;
          align-items: flex-start;
          gap: 17px;
          margin: 25px 0;
          min-width: 0;
        }

        .contact-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: rgba(0,174,255,0.12);
          color: #00aeff;
          font-size: 21px;
        }

        .contact-detail h3 {
          margin: 2px 0 8px;
          font-size: 16px;
        }

        .contact-detail a,
        .contact-detail p {
          color: #aebdd1;
          text-decoration: none;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .contact-detail a:hover {
          color: #00aeff;
        }

        .contact-form label {
          display: block;
          color: #dce8f5;
          font-size: 14px;
          margin-bottom: 9px;
        }

        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          display: block;
          width: 100%;
          padding: 14px 15px;
          background: #030c1d;
          border: 1px solid #233954;
          border-radius: 9px;
          color: #ffffff;
          font-size: 14px;
          outline: none;
          margin-bottom: 20px;
          box-sizing: border-box;
          font-family: inherit;
        }

        .contact-form input:focus,
        .contact-form select:focus,
        .contact-form textarea:focus {
          border-color: #00aeff;
        }

        .contact-form select option {
          background: #030c1d;
        }

        .contact-form textarea {
          min-height: 130px;
          resize: vertical;
        }

        .contact-submit {
          width: 100%;
          padding: 15px;
          background: #00aeff;
          color: #030c1d;
          border: none;
          border-radius: 9px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .contact-submit:hover:not(:disabled) {
          background: #ffffff;
          transform: translateY(-2px);
        }

        .contact-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .contact-status {
          padding: 13px 15px;
          margin-bottom: 22px;
          border-radius: 9px;
          font-size: 14px;
          line-height: 1.6;
        }

        .contact-status.success {
          background: #123b2a;
          border: 1px solid #238653;
          color: #7df0ad;
        }

        .contact-status.error {
          background: #451d25;
          border: 1px solid #a94350;
          color: #ffaaaa;
        }

        .contact-bottom {
          max-width: 1150px;
          margin: 45px auto 0;
          text-align: center;
          padding: 35px 20px;
          border-radius: 15px;
          background: #09172d;
        }

        .contact-bottom h2 {
          font-size: 25px;
          margin-bottom: 12px;
        }

        .contact-bottom p {
          color: #aebdd1;
          line-height: 1.7;
        }

        .contact-bottom a {
          display: inline-block;
          margin-top: 12px;
          padding: 13px 28px;
          border-radius: 8px;
          background: #00aeff;
          color: #030c1d;
          text-decoration: none;
          font-weight: bold;
        }

        .contact-bottom a:hover {
          background: #ffffff;
        }

        @media (max-width: 800px) {
          .contact-page {
            padding: 25px 5% 60px;
          }

          .contact-heading {
            margin-bottom: 35px;
          }

          .contact-container {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .contact-heading h1 {
            font-size: 36px;
          }
        }

        @media (max-width: 480px) {
          .contact-page {
            padding: 20px 16px 45px;
          }

          .contact-heading h1 {
            font-size: 30px;
          }

          .contact-heading p {
            font-size: 14px;
          }

          .contact-info,
          .contact-form {
            padding: 22px 18px;
          }

          .contact-info h2,
          .contact-form h2 {
            font-size: 22px;
          }

          .contact-detail {
            gap: 12px;
          }

          .contact-bottom {
            padding: 30px 18px;
          }
        }
      `}</style>

      <main className="contact-page">
        <div className="contact-heading">
          <span>Get In Touch</span>

          <h1>
            Let's Build Something <strong>Great</strong>
          </h1>

          <p>
            Have a project in mind? Let's discuss your ideas
            and create a website that helps your business grow.
            Contact Baranwal Web & Tech today!
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h2>Contact Information</h2>

            <p>
              Have questions or need a website for your business?
              Reach out to us using the details below.
            </p>

            <div className="contact-detail">
              <div className="contact-icon">✉</div>
              <div>
                <h3>Email Address</h3>
                <a href="mailto:baranwalwebtech@gmail.com">
                  baranwalwebtech@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">☎</div>
              <div>
                <h3>Phone Number</h3>
                <a href="tel:+919321324984">
                  +91 9321324984
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">◉</div>
              <div>
                <h3>WhatsApp</h3>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">⌖</div>
              <div>
                <h3>Our Location</h3>
                <p>Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h2>Send Us a Message</h2>

            <p>
              Fill out the form below. Your inquiry will be
              submitted to Baranwal Web & Tech. We'll get
              back to you soon!
            </p>

            <form onSubmit={handleSubmit}>
              {status.message && (
                <div
                  className={`contact-status ${status.type}`}
                  role="alert"
                >
                  {status.message}
                </div>
              )}

              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="contact-phone">Your Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                maxLength={10}
                required
              />

              <label htmlFor="contact-service">
                Service Interested In
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="Website Development">
                  Website Development
                </option>
                <option value="E-commerce Website">
                  E-commerce Website
                </option>
                <option value="Website Redesign">
                  Website Redesign
                </option>
                <option value="UI/UX Design">
                  UI/UX Design
                </option>
                <option value="Other">Other</option>
              </select>

              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Sending Message..."
                  : "Submit Inquiry →"}
              </button>
            </form>
          </div>
        </div>

        <div className="contact-bottom">
          <h2>Ready to Start Your Project?</h2>

          <p>
            Let's turn your business idea into a powerful
            online presence.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat With Us Now →
          </a>
        </div>
      </main>
    </>
  );
}

export default ContactPage;
