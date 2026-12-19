
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const processSteps = [
  {
    number: "01",
    title: "Discovery & Discussion",
    description:
      "We start by understanding your business, goals, target audience and project requirements.",
    points: [
      "Understand your business",
      "Discuss project requirements",
      "Define project goals",
    ],
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description:
      "We prepare a clear project roadmap and decide the structure, features and technical approach.",
    points: [
      "Plan website structure",
      "Define functionality",
      "Choose suitable technologies",
    ],
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "We create a professional visual direction focused on usability, consistency and your brand identity.",
    points: [
      "Create visual layouts",
      "Focus on user experience",
      "Maintain brand consistency",
    ],
  },
  {
    number: "04",
    title: "Development",
    description:
      "We transform the approved design into a responsive and functional digital experience.",
    points: [
      "Frontend development",
      "Backend integration when required",
      "Responsive implementation",
    ],
  },
  {
    number: "05",
    title: "Testing & Quality",
    description:
      "We test the website to identify issues and improve performance, functionality and compatibility.",
    points: [
      "Check website functionality",
      "Test mobile responsiveness",
      "Fix identified issues",
    ],
  },
  {
    number: "06",
    title: "Launch & Support",
    description:
      "After final approval, we prepare the website for launch and provide agreed post-launch support.",
    points: [
      "Final review",
      "Website deployment",
      "Ongoing support as agreed",
    ],
  },
];

const ProcessPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Website Development Process | Baranwal Web & Tech</title>
        <meta
          name="description"
          content="Discover the six-step website development process at Baranwal Web & Tech, from project discovery and planning to UI/UX design, development, testing, launch and support."
        />
      </Helmet>

      <style>{`
        .bwt-process {
          width: 100%;
          min-height: 100vh;
          padding: 55px 5% 90px;
          background: #030c1d;
          color: #ffffff;
          overflow: hidden;
        }

        .bwt-process-container {
          max-width: 1250px;
          margin: auto;
        }

        .bwt-process-label {
          color: #00aeff;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .bwt-process-hero {
          padding: 0 0 65px;
          border-bottom: 1px solid rgba(255,255,255,0.09);
        }

        .bwt-process-hero h1 {
          max-width: 850px;
          margin: 20px 0;
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.1;
          font-weight: 800;
        }

        .bwt-process-hero h1 span {
          color: #079cff;
        }

        .bwt-process-hero p {
          max-width: 700px;
          color: #b9c7d9;
          font-size: 18px;
          line-height: 1.8;
        }

        .bwt-process-heading {
          margin: 65px 0 40px;
        }

        .bwt-process-heading h2 {
          margin: 15px 0;
          font-size: clamp(30px, 4vw, 43px);
        }

        .bwt-process-heading p {
          color: #b9c7d9;
          font-size: 16px;
          line-height: 1.8;
        }

        .bwt-process-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .bwt-process-card {
          position: relative;
          padding: 32px;
          border: 1px solid #203750;
          border-radius: 18px;
          background: #071426;
          transition: 0.3s ease;
        }

        .bwt-process-card:hover {
          border-color: #00aeff;
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,100,200,0.12);
        }

        .bwt-process-number {
          display: flex;
          width: 55px;
          height: 55px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(0,174,255,0.4);
          border-radius: 14px;
          background: rgba(0,174,255,0.1);
          color: #00aeff;
          font-size: 19px;
          font-weight: 800;
        }

        .bwt-process-card h3 {
          margin: 25px 0 13px;
          font-size: 23px;
        }

        .bwt-process-card p {
          color: #b9c7d9;
          font-size: 15px;
          line-height: 1.8;
          margin: 0;
        }

        .bwt-process-card ul {
          padding: 0;
          margin: 22px 0 0;
          list-style: none;
        }

        .bwt-process-card li {
          position: relative;
          padding-left: 22px;
          margin-bottom: 12px;
          color: #d4dfed;
          font-size: 14px;
        }

        .bwt-process-card li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #00aeff;
          font-weight: 800;
        }

        .bwt-process-banner {
          margin-top: 75px;
          padding: 55px 35px;
          text-align: center;
          border: 1px solid #17456a;
          border-radius: 22px;
          background: #07172c;
        }

        .bwt-process-banner h2 {
          margin: 0 0 15px;
          font-size: clamp(28px, 4vw, 42px);
        }

        .bwt-process-banner p {
          max-width: 650px;
          margin: auto;
          color: #b9c7d9;
          font-size: 16px;
          line-height: 1.8;
        }

        .bwt-process-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 25px;
          padding: 14px 27px;
          border-radius: 35px;
          background: #087fe5;
          color: #ffffff;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          transition: 0.25s ease;
        }

        .bwt-process-button:hover {
          background: #00aeff;
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,174,255,0.2);
        }

        @media (max-width: 768px) {
          .bwt-process {
            padding: 45px 20px 60px;
          }

          .bwt-process-hero {
            padding: 0 0 45px;
          }

          .bwt-process-hero h1 {
            font-size: clamp(38px, 9vw, 58px);
          }

          .bwt-process-hero p {
            font-size: 16px;
          }

          .bwt-process-heading {
            margin: 50px 0 30px;
          }

          .bwt-process-grid {
            grid-template-columns: 1fr;
          }

          .bwt-process-card {
            padding: 25px;
          }

          .bwt-process-banner {
            margin-top: 55px;
            padding: 40px 20px;
          }
        }
      `}</style>

      <main className="bwt-process">
        <div className="bwt-process-container">

          <section className="bwt-process-hero">
            <span className="bwt-process-label">
              HOW WE WORK
            </span>

            <h1>
              From Idea to
              <br />
              <span>Digital Reality.</span>
            </h1>

            <p>
              Every successful project starts with a clear
              process. We follow a structured approach to
              turn your ideas into professional digital
              solutions.
            </p>
          </section>

          <section className="bwt-process-heading">
            <span className="bwt-process-label">
              OUR WORKFLOW
            </span>

            <h2>How We Bring Your Ideas to Life</h2>

            <p>
              Six focused stages designed to keep your
              project organized, transparent and moving
              forward.
            </p>
          </section>

          <section className="bwt-process-grid">
            {processSteps.map((step) => (
              <article
                className="bwt-process-card"
                key={step.number}
              >
                <div className="bwt-process-number">
                  {step.number}
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <ul>
                  {step.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="bwt-process-banner">
            <h2>Ready to Start Your Project?</h2>

            <p>
              Have an idea or business requirement?
              Let's discuss your goals and find the right
              digital solution.
            </p>

            <Link
              to="/contact"
              className="bwt-process-button"
            >
              Discuss Your Project →
            </Link>
          </section>

        </div>
      </main>
    </>
  );
};

export default ProcessPage;
