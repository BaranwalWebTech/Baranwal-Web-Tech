
import React, { useState } from "react";
import { Link } from "react-router-dom";

function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        service: "",
        message: "",
    });

    const whatsappNumber = "919321324984";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const whatsappMessage = `
Hello Baranwal WebTech!

Name: ${formData.name}
Email: ${formData.email}
Service: ${formData.service}

Message:
${formData.message}
    `;

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            whatsappMessage
        )}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    return (
        <>
            <style>{`
        .contact-page {
          background: #030c1d;
          color: #ffffff;
          min-height: 100vh;
          padding: 90px 7%;
          font-family: Arial, sans-serif;
        }

        .contact-heading {
          text-align: center;
          max-width: 750px;
          margin: 0 auto 65px;
        }

        .contact-heading span {
          color: #00aeff;
          font-size: 14px;
          font-weight: bold;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .contact-heading h1 {
          font-size: 48px;
          margin: 18px 0;
        }

        .contact-heading h1 strong {
          color: #00aeff;
        }

        .contact-heading p {
          color: #b8c5d8;
          line-height: 1.8;
          font-size: 16px;
        }

        .contact-container {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 40px;
        }

        .contact-info,
        .contact-form {
          background: #09172d;
          border: 1px solid rgba(0, 174, 255, 0.2);
          border-radius: 18px;
          padding: 35px;
        }

        .contact-info h2,
        .contact-form h2 {
          font-size: 25px;
          margin: 0 0 15px;
        }

        .contact-info > p {
          color: #aebdd1;
          line-height: 1.7;
          margin-bottom: 35px;
        }

        .contact-detail {
          display: flex;
          align-items: flex-start;
          gap: 17px;
          margin: 25px 0;
        }

        .contact-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: rgba(0, 174, 255, 0.12);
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
          line-height: 1.6;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .contact-detail a:hover {
          color: #00aeff;
        }

        .contact-form > p {
          color: #aebdd1;
          margin-bottom: 28px;
          line-height: 1.7;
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
          width: 100%;
          padding: 14px 15px;
          background: #030c1d;
          border: 1px solid #233954;
          border-radius: 9px;
          color: #ffffff;
          font-size: 14px;
          outline: none;
          margin-bottom: 22px;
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

        .contact-submit:hover {
          background: #ffffff;
          transform: translateY(-2px);
        }

        .contact-bottom {
          text-align: center;
          margin-top: 65px;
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
            padding: 65px 5%;
          }

          .contact-container {
            grid-template-columns: 1fr;
          }

          .contact-heading h1 {
            font-size: 36px;
          }
        }

        @media (max-width: 480px) {
          .contact-info,
          .contact-form {
            padding: 23px;
          }

          .contact-heading h1 {
            font-size: 30px;
          }
        }
      `}</style>

            <section className="contact-page">
                <div className="contact-heading">
                    <span>Get In Touch</span>

                    <h1>
                        Let's Build Something <strong>Great</strong>
                    </h1>

                    <p>
                        Have a project in mind? Let's discuss your ideas and
                        create a website that helps your business grow.
                        Contact Baranwal WebTech today!
                    </p>
                </div>

                <div className="contact-container">
                    {/* Contact Information */}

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
                                    href="https://wa.me/919321324984"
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

                    {/* Contact Form */}

                    <div className="contact-form">
                        <h2>Send Us a Message</h2>

                        <p>
                            Fill out the form below. Your message will be
                            prepared and sent through WhatsApp.
                        </p>

                        <form onSubmit={handleSubmit}>
                            <label>Your Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label>Your Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <label>Service Interested In</label>
                            <select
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
                                <option value="Other">
                                    Other
                                </option>
                            </select>

                            <label>Your Message</label>
                            <textarea
                                name="message"
                                placeholder="Tell us about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />

                            <button type="submit" className="contact-submit">
                                Send Message on WhatsApp →
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom CTA */}

                <div className="contact-bottom">
                    <h2>Ready to Start Your Project?</h2>

                    <p>
                        Let's turn your business idea into a powerful
                        online presence.
                    </p>

                    <a
                        href="https://wa.me/919321324984"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Chat With Us Now →
                    </a>
                </div>
            </section>
        </>
    );
}

export default ContactPage;
