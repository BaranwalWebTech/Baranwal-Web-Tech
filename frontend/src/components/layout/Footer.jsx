
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    const whatsappNumber = "919321324984";

    return (
        <>
            <style>{`
        .bwt-footer {
          background: #020916;
          color: #ffffff;
          padding: 65px 7% 20px;
          border-top: 1px solid rgba(0, 174, 255, 0.2);
          font-family: Arial, sans-serif;
        }

        .footer-container {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 40px;
        }

        .footer-brand h2 {
          font-size: 27px;
          margin: 0 0 15px;
          color: #ffffff;
        }

        .footer-brand h2 span {
          color: #00aeff;
        }

        .footer-brand p {
          color: #aebdd1;
          font-size: 14px;
          line-height: 1.8;
          max-width: 300px;
        }

        .footer-column h3 {
          font-size: 17px;
          margin: 5px 0 22px;
          color: #ffffff;
          position: relative;
        }

        .footer-column h3::after {
          content: "";
          display: block;
          width: 35px;
          height: 2px;
          background: #00aeff;
          margin-top: 10px;
        }

        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-column li {
          margin-bottom: 14px;
        }

        .footer-column a {
          color: #aebdd1;
          text-decoration: none;
          font-size: 14px;
          transition: 0.3s;
          overflow-wrap: anywhere;
        }

        .footer-column a:hover {
          color: #00aeff;
          padding-left: 4px;
        }

        .footer-contact-item {
          color: #aebdd1;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 15px;
          overflow-wrap: anywhere;
        }

        .footer-contact-item strong {
          color: #00aeff;
          display: block;
          margin-bottom: 4px;
        }

        .footer-contact-item a {
          color: #aebdd1;
        }

        .footer-bottom {
          max-width: 1250px;
          margin: 50px auto 0;
          padding-top: 22px;
          border-top: 1px solid #1b2a3d;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .footer-bottom p {
          color: #8292a8;
          font-size: 13px;
          margin: 0;
          line-height: 1.7;
        }

        .footer-bottom a {
          color: #00aeff;
          text-decoration: none;
        }

        .footer-bottom a:hover {
          color: #ffffff;
        }

        .footer-social {
          display: flex;
          gap: 12px;
        }

        .footer-social a {
          width: 36px;
          height: 36px;
          border: 1px solid #263b55;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #00aeff;
          font-size: 14px;
          transition: 0.3s;
        }

        .footer-social a:hover {
          background: #00aeff;
          color: #030c1d;
          border-color: #00aeff;
        }

        @media (max-width: 950px) {
          .footer-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 35px;
          }
        }

        @media (max-width: 550px) {
          .bwt-footer {
            padding: 50px 6% 20px;
          }

          .footer-container {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

            <footer className="bwt-footer">
                <div className="footer-container">

                    {/* Brand Section */}

                    <div className="footer-brand">
                        <h2>
                            Baranwal<span>WebTech</span>
                        </h2>

                        <p>
                            We build modern, responsive and professional
                            websites that help businesses grow online.
                            Let's turn your ideas into digital experiences.
                        </p>
                    </div>

                    {/* Quick Links */}

                    <div className="footer-column">
                        <h3>Quick Links</h3>

                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/work">Our Work</Link></li>
                            <li><Link to="/process">Our Process</Link></li>
                            <li><Link to="/faq">FAQs</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}

                    <div className="footer-column">
                        <h3>Our Services</h3>

                        <ul>
                            <li>
                                <Link to="/services">Website Development</Link>
                            </li>
                            <li>
                                <Link to="/services">E-commerce Websites</Link>
                            </li>
                            <li>
                                <Link to="/services">Website Redesign</Link>
                            </li>
                            <li>
                                <Link to="/services">UI/UX Design</Link>
                            </li>
                            <li>
                                <Link to="/services">Responsive Design</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Details */}

                    <div className="footer-column">
                        <h3>Contact Us</h3>

                        <div className="footer-contact-item">
                            <strong>Email</strong>
                            <a href="mailto:baranwalwebtech@gmail.com">
                                baranwalwebtech@gmail.com
                            </a>
                        </div>

                        <div className="footer-contact-item">
                            <strong>Phone</strong>
                            <a href="tel:+919321324984">
                                +91 9321324984
                            </a>
                        </div>

                        <div className="footer-contact-item">
                            <strong>WhatsApp</strong>
                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Chat With Us
                            </a>
                        </div>

                        <div className="footer-contact-item">
                            <strong>Location</strong>
                            Mumbai, Maharashtra, India
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Baranwal WebTech.
                        All Rights Reserved.
                    </p>

                    <p>
                        Designed & Developed by{" "}
                        <Link to="/">Baranwal WebTech</Link>
                    </p>

                    <div className="footer-social">
                        <a
                            href="https://wa.me/919321324984"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                        >
                            W
                        </a>

                        <a
                            href="mailto:baranwalwebtech@gmail.com"
                            aria-label="Email"
                        >
                            @
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;
