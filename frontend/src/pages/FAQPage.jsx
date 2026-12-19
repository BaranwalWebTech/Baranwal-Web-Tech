
import { useState } from "react";
import { Helmet } from "react-helmet-async";

const FAQPage = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);

  const faqs = [
    {
      question: "How much does a website cost?",
      answer:
        "Website pricing depends on your requirements, features and complexity. Contact us with your project details for a customized quotation.",
    },
    {
      question: "How long does it take to develop a website?",
      answer:
        "A standard business website usually takes 1–3 weeks. Larger and more complex projects may require additional development time.",
    },
    {
      question: "Will my website work on mobile devices?",
      answer:
        "Yes. We build responsive websites that work smoothly across desktops, tablets and mobile devices.",
    },
    {
      question: "Can you redesign my existing website?",
      answer:
        "Absolutely! We can redesign your existing website with a modern appearance, improved performance and better user experience.",
    },
    {
      question: "Do you provide SEO services?",
      answer:
        "Yes. We provide SEO services to help improve your website's search engine visibility and online presence.",
    },
    {
      question: "Will I be able to update my website?",
      answer:
        "Yes. Depending on your project, we can provide an easy-to-manage website and guidance for making future updates.",
    },
    {
      question: "Do you provide website maintenance?",
      answer:
        "Yes. We offer website maintenance and support to help keep your website updated, secure and running smoothly.",
    },
    {
      question: "How can I start a project?",
      answer:
        "Simply contact Baranwal Web & Tech through our contact page. Share your requirements and we will discuss the next steps.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | Baranwal Web & Tech</title>
        <meta
          name="description"
          content="Find answers to common questions about website development costs, project timelines, responsive design, website redesign, SEO services and maintenance at Baranwal Web & Tech."
        />
      </Helmet>

      <style>{`
        .bwt-faq {
          min-height: 100vh;
          padding: 55px 25px 90px;
          background: #030c1d;
          color: #ffffff;
          overflow: hidden;
        }

        .bwt-faq-container {
          max-width: 1100px;
          margin: auto;
        }

        .bwt-faq-heading {
          text-align: center;
          margin-bottom: 55px;
        }

        .bwt-faq-tag {
          display: inline-block;
          color: #00bfff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 18px;
        }

        .bwt-faq-heading h1 {
          font-size: clamp(38px, 5vw, 60px);
          line-height: 1.15;
          margin: 0 0 20px;
          font-weight: 800;
        }

        .bwt-faq-heading h1 span {
          color: #00bfff;
        }

        .bwt-faq-heading p {
          max-width: 650px;
          margin: auto;
          color: #aebdd0;
          font-size: 17px;
          line-height: 1.8;
        }

        .bwt-faq-list {
          max-width: 900px;
          margin: auto;
        }

        .bwt-faq-item {
          margin-bottom: 16px;
          border: 1px solid rgba(0,191,255,0.18);
          border-radius: 12px;
          background: rgba(8,25,48,0.75);
          overflow: hidden;
          transition: 0.3s ease;
        }

        .bwt-faq-item.active {
          border-color: #008fdb;
          box-shadow: 0 5px 25px rgba(0,153,255,0.08);
        }

        .bwt-faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 23px 25px;
          border: none;
          background: transparent;
          color: #ffffff;
          text-align: left;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
        }

        .bwt-faq-question:hover {
          color: #00bfff;
        }

        .bwt-faq-icon {
          width: 30px;
          height: 30px;
          min-width: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(0,191,255,0.12);
          color: #00bfff;
          font-size: 22px;
          transition: 0.3s ease;
        }

        .bwt-faq-item.active .bwt-faq-icon {
          background: #008fdb;
          color: white;
          transform: rotate(180deg);
        }

        .bwt-faq-answer {
          padding: 0 25px 23px;
          color: #aebdd0;
          font-size: 15px;
          line-height: 1.8;
        }

        .bwt-faq-cta {
          text-align: center;
          margin-top: 65px;
          padding: 45px 25px;
          border: 1px solid rgba(0,191,255,0.2);
          border-radius: 16px;
          background: linear-gradient(
            135deg,
            rgba(0,119,255,0.13),
            rgba(0,191,255,0.03)
          );
        }

        .bwt-faq-cta h2 {
          font-size: 29px;
          margin: 0 0 15px;
        }

        .bwt-faq-cta p {
          color: #aebdd0;
          font-size: 15px;
          margin-bottom: 25px;
        }

        .bwt-faq-cta a {
          display: inline-block;
          padding: 13px 27px;
          border-radius: 30px;
          background: #087acb;
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.3s ease;
        }

        .bwt-faq-cta a:hover {
          background: #00aaff;
          box-shadow: 0 0 20px rgba(0,170,255,0.3);
        }

        @media (max-width: 600px) {
          .bwt-faq {
            padding: 45px 18px 65px;
          }

          .bwt-faq-heading {
            margin-bottom: 35px;
          }

          .bwt-faq-heading p {
            font-size: 15px;
          }

          .bwt-faq-question {
            padding: 19px 16px;
            font-size: 14px;
          }

          .bwt-faq-answer {
            padding: 0 16px 20px;
            font-size: 14px;
          }

          .bwt-faq-cta {
            margin-top: 45px;
            padding: 35px 20px;
          }

          .bwt-faq-cta h2 {
            font-size: 23px;
          }
        }
      `}</style>

      <main className="bwt-faq">
        <div className="bwt-faq-container">
          <div className="bwt-faq-heading">
            <span className="bwt-faq-tag">
              HAVE QUESTIONS?
            </span>

            <h1>
              Frequently Asked <span>Questions</span>
            </h1>

            <p>
              Everything you need to know about our web
              development services, projects and process.
              Can't find your answer? Get in touch with us.
            </p>
          </div>

          <div className="bwt-faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`bwt-faq-item ${
                  activeFAQ === index ? "active" : ""
                }`}
                key={index}
              >
                <button
                  className="bwt-faq-question"
                  onClick={() =>
                    setActiveFAQ(
                      activeFAQ === index ? -1 : index
                    )
                  }
                  aria-expanded={activeFAQ === index}
                >
                  <span>{faq.question}</span>

                  <span className="bwt-faq-icon">
                    {activeFAQ === index ? "−" : "+"}
                  </span>
                </button>

                {activeFAQ === index && (
                  <div className="bwt-faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bwt-faq-cta">
            <h2>Still Have Questions?</h2>

            <p>
              Let's discuss your project and find the
              right digital solution for your business.
            </p>

            <a href="/contact">
              Contact Us →
            </a>
          </div>
        </div>
      </main>
    </>
  );
};

export default FAQPage;
