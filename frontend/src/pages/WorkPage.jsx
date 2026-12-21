import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const projects = [
  {
    number: "01",
    category: "Fitness & Wellness",
    title: "FitZone Fitness Website",
    description:
      "A complete fitness website featuring training programs, memberships and a modern fitness-focused online experience.",
    type: "Live Project",
    theme: "fitness",
    url: "https://fit-zone-fitness.vercel.app/",
  },
  {
    number: "02",
    category: "Education & Beauty",
    title: "Sisters Beauty Academy",
    description:
      "A beauty academy website designed to showcase courses, beauty training and academy information.",
    type: "Live Project",
    theme: "beauty",
    url: "https://sisters-beauty-academy.vercel.app/",
  },
  {
    number: "03",
    category: "Healthcare",
    title: "Clinic Website",
    description:
      "A clinic website concept focused on presenting healthcare services and making information accessible.",
    type: "Concept Project",
    theme: "clinic",
    url: null,
  },
];

const WorkPage = () => {
  return (
    <>
      <SEO
        title="Our Portfolio & Projects | Baranwal Web & Tech"
        description="Explore website design and development projects by Baranwal Web & Tech, including fitness, beauty academy and healthcare websites."
      />

      <style>{`
        .bwt-work {
          min-height: 100vh;
          padding: 65px 5% 90px;
          background: #030c1d;
          color: #ffffff;
        }

        .bwt-work-container {
          max-width: 1250px;
          margin: auto;
        }

        .bwt-work-label {
          color: #00aeff;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .bwt-work-heading {
          margin: 20px 0;
          font-size: clamp(42px, 6vw, 70px);
          line-height: 1.1;
        }

        .bwt-work-heading span {
          color: #079cff;
        }

        .bwt-work-intro {
          max-width: 680px;
          color: #b9c7d9;
          font-size: 18px;
          line-height: 1.8;
          margin-bottom: 65px;
        }

        .bwt-work-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .bwt-project-card {
          overflow: hidden;
          border: 1px solid #203750;
          border-radius: 17px;
          background: #071426;
          transition: 0.3s ease;
        }

        .bwt-project-card:hover {
          transform: translateY(-7px);
          border-color: #00aeff;
          box-shadow: 0 15px 35px rgba(0, 100, 200, 0.12);
        }

        .bwt-project-preview {
          min-height: 230px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .bwt-project-preview::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 50%;
          right: -65px;
          bottom: -100px;
        }

        .bwt-project-preview.fitness {
          background: linear-gradient(135deg, #101d2c, #075078);
        }

        .bwt-project-preview.beauty {
          background: linear-gradient(135deg, #28172b, #8c426f);
        }

        .bwt-project-preview.clinic {
          background: linear-gradient(135deg, #dcecff, #80b8e9);
          color: #092447;
        }

        .bwt-project-number {
          font-size: 13px;
          font-weight: 700;
          opacity: 0.8;
          letter-spacing: 2px;
        }

        .bwt-project-preview h3 {
          max-width: 270px;
          margin: 0;
          font-size: 30px;
          line-height: 1.15;
          position: relative;
          z-index: 1;
        }

        .bwt-project-type {
          display: inline-block;
          width: fit-content;
          margin-top: 22px;
          padding: 7px 11px;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .bwt-project-info {
          padding: 25px;
        }

        .bwt-project-category {
          color: #00aeff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .bwt-project-info h3 {
          margin: 12px 0;
          font-size: 22px;
        }

        .bwt-project-info p {
          min-height: 78px;
          margin: 0;
          color: #b9c7d9;
          font-size: 14px;
          line-height: 1.8;
        }

        .bwt-project-link {
          display: inline-block;
          margin-top: 22px;
          color: #00aeff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.25s ease;
        }

        .bwt-project-link:hover {
          color: #ffffff;
          transform: translateX(4px);
        }

        .bwt-work-cta {
          margin-top: 80px;
          padding: 50px 30px;
          text-align: center;
          border: 1px solid #17456a;
          border-radius: 20px;
          background: #07172c;
        }

        .bwt-work-cta h2 {
          font-size: clamp(27px, 4vw, 40px);
          margin: 0 0 15px;
        }

        .bwt-work-cta p {
          color: #b9c7d9;
          line-height: 1.7;
        }

        .bwt-work-button {
          display: inline-block;
          margin-top: 15px;
          padding: 14px 26px;
          border-radius: 30px;
          background: #087fe5;
          color: #ffffff;
          text-decoration: none;
          font-weight: 700;
          transition: 0.25s ease;
        }

        .bwt-work-button:hover {
          background: #00aeff;
          transform: translateY(-3px);
        }

        @media (max-width: 950px) {
          .bwt-work-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 650px) {
          .bwt-work {
            padding: 55px 20px 60px;
          }

          .bwt-work-grid {
            grid-template-columns: 1fr;
          }

          .bwt-work-intro {
            font-size: 16px;
            margin-bottom: 40px;
          }

          .bwt-work-cta {
            padding: 35px 20px;
          }
        }
      `}</style>

      <main className="bwt-work">
        <div className="bwt-work-container">
          <span className="bwt-work-label">
            OUR PORTFOLIO
          </span>

          <h1 className="bwt-work-heading">
            Built with <span>Purpose.</span>
          </h1>

          <p className="bwt-work-intro">
            Explore our digital projects and creative work.
            We focus on building modern, responsive and
            business-focused digital experiences.
          </p>

          <section className="bwt-work-grid">
            {projects.map((project) => (
              <article
                className="bwt-project-card"
                key={project.number}
              >
                <div
                  className={`bwt-project-preview ${project.theme}`}
                >
                  <span className="bwt-project-number">
                    PROJECT / {project.number}
                  </span>

                  <div>
                    <h3>{project.title}</h3>

                    <span className="bwt-project-type">
                      {project.type}
                    </span>
                  </div>
                </div>

                <div className="bwt-project-info">
                  <span className="bwt-project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  {project.url && (
                    <a
                      href={project.url}
                      className="bwt-project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Website ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>

          <section className="bwt-work-cta">
            <h2>Have a Project for Us?</h2>

            <p>
              Let's create something meaningful for your business.
            </p>

            <Link
              to="/contact"
              className="bwt-work-button"
            >
              Start a Project →
            </Link>
          </section>
        </div>
      </main>
    </>
  );
};

export default WorkPage;