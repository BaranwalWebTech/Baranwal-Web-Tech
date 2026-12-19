
import SEO from "../components/SEO";

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Us | Baranwal Web & Tech - Mumbai"
        description="Learn about Baranwal Web & Tech, a Mumbai-based digital solutions agency focused on modern website design, web development and creating professional digital experiences for businesses."
      />

      <style>{`
        .bwt-about {
          width: 100%;
          min-height: 100vh;
          padding: 35px 5% 90px;
          background: #030c1d;
          color: #ffffff;
          overflow: hidden;
        }
        .bwt-about-container {
          max-width: 1250px;
          margin: auto;
        }

        .bwt-about-hero {
          padding: 0 0 85px;
          border-bottom: 1px solid rgba(255,255,255,0.09);
        }

        .bwt-about-label {
          color: #00aeff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .bwt-about-hero h1 {
          max-width: 900px;
          margin: 22px 0;
          font-size: clamp(42px, 6vw, 76px);
          line-height: 1.08;
          font-weight: 800;
        }

        .bwt-about-hero h1 span {
          color: #079cff;
        }

        .bwt-about-hero p {
          max-width: 720px;
          color: #bdcadd;
          font-size: 19px;
          line-height: 1.8;
        }

        .bwt-about-section {
          padding: 85px 0;
          border-bottom: 1px solid rgba(255,255,255,0.09);
        }

        .bwt-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
        }

        .bwt-about-section h2 {
          margin: 15px 0 22px;
          font-size: clamp(30px, 4vw, 43px);
          line-height: 1.2;
        }

        .bwt-about-section p {
          color: #b9c7d9;
          font-size: 17px;
          line-height: 1.9;
          margin: 0 0 18px;
        }

        .bwt-about-highlight {
          padding: 35px;
          border: 1px solid rgba(0,174,255,0.3);
          border-radius: 20px;
          background: #07172c;
          box-shadow: 0 15px 45px rgba(0,0,0,0.15);
        }

        .bwt-about-highlight h3 {
          color: #00aeff;
          font-size: 23px;
          margin: 0 0 15px;
        }

        .bwt-about-highlight p {
          margin: 0;
        }

        .bwt-about-values {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          margin-top: 35px;
        }

        .bwt-about-card {
          padding: 28px;
          border: 1px solid #203750;
          border-radius: 16px;
          background: #071426;
          transition: 0.25s ease;
        }

        .bwt-about-card:hover {
          border-color: #00aeff;
          transform: translateY(-5px);
        }

        .bwt-about-card h3 {
          font-size: 21px;
          margin: 0 0 12px;
        }

        .bwt-about-card p {
          font-size: 15px;
          margin: 0;
        }

        .bwt-about-cta {
          margin-top: 85px;
          padding: 55px 35px;
          text-align: center;
          border: 1px solid #17456a;
          border-radius: 22px;
          background: #07172c;
        }

        .bwt-about-cta h2 {
          font-size: clamp(28px, 4vw, 42px);
          margin: 0 0 15px;
        }

        .bwt-about-cta p {
          color: #b9c7d9;
          font-size: 17px;
          line-height: 1.7;
        }

        .bwt-about-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 18px;
          padding: 15px 27px;
          border-radius: 35px;
          background: #087fe5;
          color: #ffffff;
          text-decoration: none;
          font-size: 16px;
          font-weight: 700;
          transition: 0.25s ease;
        }

        .bwt-about-button:hover {
          background: #00aeff;
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,174,255,0.2);
        }

        @media (max-width: 768px) {
          .bwt-about {
            padding: 55px 20px 60px;
          }

          .bwt-about-hero {
            padding: 20px 0 60px;
          }

          .bwt-about-hero p {
            font-size: 16px;
          }

          .bwt-about-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .bwt-about-section {
            padding: 60px 0;
          }

          .bwt-about-values {
            grid-template-columns: 1fr;
          }

          .bwt-about-cta {
            margin-top: 60px;
            padding: 40px 20px;
          }
        }
      `}</style>

      <main className="bwt-about">
        <div className="bwt-about-container">

          <section className="bwt-about-hero">
            <span className="bwt-about-label">
              ABOUT BARANWAL WEB & TECH
            </span>

            <h1>
              Turning Ideas Into
              <br />
              <span>Digital Solutions.</span>
            </h1>

            <p>
              We are Baranwal Web & Tech, a digital solutions
              agency focused on building modern websites,
              powerful web applications and meaningful digital
              experiences for businesses.
            </p>
          </section>

          <section className="bwt-about-section">
            <div className="bwt-about-grid">
              <div>
                <span className="bwt-about-label">
                  WHO WE ARE
                </span>

                <h2>
                  Building Digital Experiences That Matter.
                </h2>

                <p>
                  At Baranwal Web & Tech, we believe a strong
                  digital presence helps businesses connect
                  with people and communicate their value.
                </p>

                <p>
                  We focus on creating professional,
                  responsive and user-friendly digital
                  solutions with attention to design,
                  performance and functionality.
                </p>
              </div>

              <div className="bwt-about-highlight">
                <h3>Our Approach</h3>

                <p>
                  Every project starts with understanding
                  the business, its goals and its users.
                  We then turn those requirements into
                  practical digital solutions with a focus
                  on quality and usability.
                </p>
              </div>
            </div>
          </section>

          <section className="bwt-about-section">
            <span className="bwt-about-label">
              WHAT DRIVES US
            </span>

            <h2>Our Mission & Vision</h2>

            <div className="bwt-about-values">
              <div className="bwt-about-card">
                <h3>Our Mission</h3>

                <p>
                  To create accessible, professional and
                  effective digital solutions that help
                  businesses strengthen their online
                  presence and achieve their goals.
                </p>
              </div>

              <div className="bwt-about-card">
                <h3>Our Vision</h3>

                <p>
                  To build a trusted digital technology
                  brand known for thoughtful design,
                  reliable development and meaningful
                  solutions.
                </p>
              </div>
            </div>
          </section>

          <section className="bwt-about-section">
            <span className="bwt-about-label">
              WHY BARANWAL WEB & TECH
            </span>

            <h2>What We Focus On</h2>

            <div className="bwt-about-values">
              <div className="bwt-about-card">
                <h3>Modern Design</h3>
                <p>
                  Clean and professional interfaces
                  designed around user experience.
                </p>
              </div>

              <div className="bwt-about-card">
                <h3>Responsive Development</h3>
                <p>
                  Websites designed to work across
                  desktops, tablets and mobile devices.
                </p>
              </div>

              <div className="bwt-about-card">
                <h3>Business Focus</h3>
                <p>
                  Practical digital solutions built
                  around real business requirements.
                </p>
              </div>

              <div className="bwt-about-card">
                <h3>Continuous Improvement</h3>
                <p>
                  Attention to performance, usability
                  and ongoing technical improvements.
                </p>
              </div>
            </div>
          </section>

          <section className="bwt-about-cta">
            <h2>Have a Project in Mind?</h2>

            <p>
              Let's discuss your ideas and explore
              how we can bring them to life.
            </p>

            <a
              href="/contact"
              className="bwt-about-button"
            >
              Let's Talk
              <span>→</span>
            </a>
          </section>

        </div>
      </main>
    </>
  );
};

export default AboutPage;
