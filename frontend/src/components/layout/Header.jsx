
import React from "react";
import { Link, NavLink } from "react-router-dom";
import bwtLogo from "../../assets/bwt-logo.webp";

const Header = () => {
  return (
    <>
      <style>{`
        .bwt-header {
          width: 100%;
          position: absolute;
          top: 0;
          left: 0;
          z-index: 1000;
          background: rgba(3, 12, 29, 0.45);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .bwt-header-inner {
          max-width: 1500px;
          min-height: 126px;
          margin: auto;
          padding: 10px 45px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .bwt-logo {
          display: flex;
          align-items: center;
          gap: 15px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .bwt-logo img {
          width: 100px;
          height: 100px;
          object-fit: contain;
          display: block;
        }

        .bwt-logo-text {
          color: #fff;
          font-size: 26px;
          line-height: 1.15;
          font-weight: 800;
          white-space: nowrap;
        }

        .bwt-logo-text span {
          display: block;
          font-size: 21px;
          font-weight: 400;
          margin-top: 3px;
        }

        .bwt-navigation {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .bwt-navigation a {
          color: #fff;
          text-decoration: none;
          font-size: 17px;
          font-weight: 600;
          padding: 14px 0;
          position: relative;
          white-space: nowrap;
          transition: color 0.25s ease;
        }

        .bwt-navigation a:hover,
        .bwt-navigation a.active {
          color: #00bfff;
        }

        .bwt-navigation a.active::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: #00bfff;
        }

        .bwt-quote-button {
          border: 1px solid #087acb;
          border-radius: 30px;
          padding: 12px 23px;
          color: #fff;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          white-space: nowrap;
          transition: 0.25s ease;
          flex-shrink: 0;
        }

        .bwt-quote-button:hover {
          background: #087acb;
          box-shadow: 0 0 18px rgba(0,153,255,0.3);
        }

        @media (max-width: 1150px) {
          .bwt-header-inner {
            padding: 15px 25px;
            gap: 20px;
          }

          .bwt-logo img {
            width: 75px;
            height: 75px;
          }

          .bwt-logo-text {
            font-size: 20px;
          }

          .bwt-logo-text span {
            font-size: 16px;
          }

          .bwt-navigation {
            gap: 18px;
          }

          .bwt-navigation a {
            font-size: 14px;
          }
        }

        @media (max-width: 850px) {
          .bwt-header-inner {
            min-height: auto;
            flex-wrap: wrap;
            justify-content: space-between;
            padding: 12px 20px;
            gap: 15px;
          }

          .bwt-logo img {
            width: 65px;
            height: 65px;
          }

          .bwt-logo-text {
            font-size: 18px;
          }

          .bwt-logo-text span {
            font-size: 14px;
          }

          .bwt-navigation {
            order: 3;
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
            gap: 12px 22px;
          }

          .bwt-navigation a {
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .bwt-header-inner {
            padding: 12px 14px;
          }

          .bwt-logo {
            gap: 8px;
          }

          .bwt-logo img {
            width: 55px;
            height: 55px;
          }

          .bwt-logo-text {
            font-size: 15px;
          }

          .bwt-logo-text span {
            font-size: 12px;
          }

          .bwt-navigation {
            gap: 10px 16px;
          }

          .bwt-navigation a {
            font-size: 12px;
          }

          .bwt-quote-button {
            padding: 9px 12px;
            font-size: 11px;
          }
        }
      `}</style>

      <header className="bwt-header">
        <div className="bwt-header-inner">

          <Link to="/" className="bwt-logo">
            <img src={bwtLogo} alt="Baranwal Web & Tech Logo" />

            <div className="bwt-logo-text">
              BARANWAL
              <span>WEB & TECH</span>
            </div>
          </Link>

          <nav className="bwt-navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/work">Work</NavLink>
            <NavLink to="/process">Process</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <Link to="/contact" className="bwt-quote-button">
            Get a Quote&nbsp; →
          </Link>

        </div>
      </header>
    </>
  );
};

export default Header;
