import WorkPage from "../../pages/WorkPage";
import heroVisual from "../../assets/bwt-hero-visual.webp";

const Hero = () => {
  return (
    <>
      <style>{`
        .bwt-hero {
          position: relative;
          min-height: 620px;
          background: #030c1d;
          color: #fff;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 55px 0 55px;
          box-sizing: border-box;
        }

        .bwt-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg,
              #030c1d 0%,
              rgba(3,12,29,0.98) 35%,
              rgba(3,12,29,0.55) 65%,
              rgba(3,12,29,0.05) 100%);
          z-index: 1;
        }

        .bwt-hero-visual {
          position: absolute;
          right: 0;
          top: 65px;
          width: 59%;
          height: 460px;
          background-image: url(${heroVisual});
          background-size: contain;
          background-position: center right;
          background-repeat: no-repeat;
        }

        .bwt-hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1360px;
          margin: auto;
          padding: 0 30px;
          box-sizing: border-box;
        }

        .bwt-hero-content {
          max-width: 790px;
        }

        .bwt-hero-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 17px;
          background: rgba(30,55,91,0.65);
          border: 1px solid rgba(100,160,255,0.2);
          border-radius: 30px;
          color: #e2eaf8;
          font-size: 13px;
          margin-bottom: 17px;
        }

        .bwt-hero-label span {
          width: 10px;
          height: 10px;
          background: #009dff;
          border-radius: 50%;
          box-shadow: 0 0 12px #009dff;
        }

        .bwt-hero h1 {
          font-size: clamp(42px, 4.1vw, 61px);
          line-height: 0.99;
          letter-spacing: -2px;
          font-weight: 800;
          margin: 0 0 18px;
        }

        .bwt-hero h1 strong {
          color: #079eff;
          display: inline-block;
        }

        .bwt-hero-description {
          color: #d1d9e8;
          font-size: 17px;
          margin-bottom: 25px;
        }

        .bwt-hero-actions {
          display: flex;
          align-items: center;
          gap: 30px;
          flex-wrap: wrap;
        }

        .bwt-explore-btn {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          background: linear-gradient(100deg,#079eff,#0755dc);
          padding: 14px 24px;
          color: #fff;
          border-radius: 30px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.25s;
        }

        .bwt-explore-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,140,255,0.35);
        }

        .bwt-intro-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #fff;
          text-decoration: none;
          font-size: 14px;
        }

        .bwt-play-icon {
          width: 43px;
          height: 43px;
          border: 1px solid #009dff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          padding-left: 3px;
        }

        .bwt-hero-features {
          display: flex;
          gap: 35px;
          margin-top: 28px;
          flex-wrap: wrap;
        }

        .bwt-hero-feature {
          color: #dce7f7;
          font-size: 13px;
          border-right: 1px solid #526078;
          padding-right: 30px;
        }

        .bwt-hero-feature strong {
          display: block;
          font-size: 17px;
          color: #fff;
          margin-bottom: 4px;
        }

        .bwt-hero-feature:last-child {
          border: none;
        }

        @media (max-width: 900px) {
          .bwt-hero {
            min-height: 700px;
            padding: 45px 0 40px;
            align-items: flex-start;
          }

          .bwt-hero-visual {
            top: auto;
            bottom: 0;
            width: 100%;
            height: 340px;
            opacity: 0.55;
            background-position: center;
          }

          .bwt-hero::before {
            background: linear-gradient(
              180deg,
              #030c1d 0%,
              rgba(3,12,29,0.95) 45%,
              rgba(3,12,29,0.25) 100%
            );
          }

          .bwt-hero-content {
            max-width: 100%;
          }
        }

          @media (max-width: 600px) {
            .bwt-hero {
            min-height: 720px;
            padding: 10px 0 35px;
            align-items: flex-start;
          }

          .bwt-hero-container {
            padding: 0 20px;
          }

          .bwt-hero h1 {
            font-size: 43px;
            letter-spacing: -1.5px;
            line-height: 1.05;
          }

          .bwt-hero-description {
            font-size: 14px;
            line-height: 1.7;
          }

          .bwt-hero-actions {
            gap: 18px;
          }

          .bwt-hero-features {
            gap: 14px;
          }

          .bwt-hero-feature {
            padding-right: 14px;
            font-size: 11px;
          }

          .bwt-hero-feature strong {
            font-size: 14px;
          }

          .bwt-hero-visual {
            height: 270px;
          }
        }
      `}</style>

      <section className="bwt-hero" id="home">
        <div className="bwt-hero-visual"></div>

        <div className="bwt-hero-container">
          <div className="bwt-hero-content">

            <div className="bwt-hero-label">
              <span></span>
              Web Development Agency • Mumbai, India
            </div>

            <h1>
              We Build
              <br />
              Digital Experiences
              <br />
              <strong>That Grow Your Business</strong>
            </h1>

            <p className="bwt-hero-description">
              Modern websites. Powerful solutions. Real business growth.
            </p>

            <div className="bwt-hero-actions">
              <a href="/work" className="bwt-explore-btn">
                Explore Our Work <span>→</span>
              </a>

              <a href="#intro" className="bwt-intro-btn">
                <span className="bwt-play-icon">▶</span>
                Watch Our Intro
              </a>
            </div>

            <div className="bwt-hero-features">
              <div className="bwt-hero-feature">
                <strong>Modern</strong>
                Websites
              </div>

              <div className="bwt-hero-feature">
                <strong>Powerful</strong>
                Solutions
              </div>

              <div className="bwt-hero-feature">
                <strong>Business</strong>
                Growth
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
