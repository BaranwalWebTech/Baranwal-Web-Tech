
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";


const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Home", path: "/", end: true },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Work", path: "/work" },
    { name: "Process", path: "/process" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <style>{`
        .bwt-header {
          width: 100%;
          position: sticky;
          top: 0;
          left: 0;
          z-index: 1000;
          background: rgba(3, 12, 29, 0.97);
          border-bottom: 1px solid rgba(0, 191, 255, 0.2);
          backdrop-filter: blur(12px);
        }

        .bwt-header-inner {
          max-width: 1500px;
          min-height: 100px;
          margin: auto;
          padding: 10px 35px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .bwt-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .bwt-logo img {
          width: 75px;
          height: 75px;
          object-fit: contain;
        }

        .bwt-logo-text {
          color: #fff;
          font-size: 23px;
          line-height: 1.15;
          font-weight: 800;
          white-space: nowrap;
        }

        .bwt-logo-text span {
          display: block;
          font-size: 18px;
          font-weight: 400;
          margin-top: 3px;
        }

        .bwt-navigation {
          display: flex;
          align-items: center;
          gap: 23px;
        }

        .bwt-navigation a {
          color: #fff;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          padding: 12px 0;
          position: relative;
          white-space: nowrap;
          transition: 0.25s;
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
          padding: 12px 20px;
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          transition: 0.25s;
          flex-shrink: 0;
        }

        .bwt-quote-button:hover {
          background: #087acb;
          box-shadow: 0 0 18px rgba(0, 153, 255, 0.3);
        }

        .bwt-menu-toggle {
          display: none;
          background: transparent;
          border: 1px solid rgba(0, 191, 255, 0.5);
          color: #00bfff;
          width: 44px;
          height: 44px;
          border-radius: 8px;
          font-size: 26px;
          cursor: pointer;
        }

        .bwt-mobile-quote {
          display: none;
        }

        @media (max-width: 1150px) {
          .bwt-header-inner {
            padding: 10px 20px;
            gap: 12px;
          }

          .bwt-logo img {
            width: 62px;
            height: 62px;
          }

          .bwt-logo-text {
            font-size: 19px;
          }

          .bwt-logo-text span {
            font-size: 15px;
          }

          .bwt-navigation {
            gap: 14px;
          }

          .bwt-navigation a {
            font-size: 13px;
          }

          .bwt-quote-button {
            padding: 10px 13px;
            font-size: 12px;
          }
        }

        @media (max-width: 850px) {
          .bwt-header-inner {
            min-height: 76px;
            padding: 8px 18px;
          }

          .bwt-logo img {
            width: 58px;
            height: 58px;
          }

          .bwt-logo-text {
            font-size: 19px;
          }

          .bwt-logo-text span {
            font-size: 14px;
          }

          .bwt-menu-toggle {
            display: block;
            margin-left: auto;
          }

          .bwt-navigation {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #030c1d;
            padding: 15px 22px 22px;
            box-sizing: border-box;
            border-bottom: 1px solid rgba(0, 191, 255, 0.3);
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .bwt-navigation.menu-open {
            display: flex;
          }

          .bwt-navigation a {
            font-size: 15px;
            padding: 13px 5px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          }

          .bwt-navigation a.active::after {
            display: none;
          }

          .bwt-quote-button {
            display: none;
          }

          .bwt-navigation .bwt-mobile-quote {
            display: block;
            margin-top: 15px;
            text-align: center;
            background: #087acb;
            border-radius: 8px;
            padding: 13px;
            color: white;
            text-decoration: none;
            font-weight: bold;
          }
        }

        @media (max-width: 480px) {
          .bwt-header-inner {
            padding: 8px 13px;
          }

          .bwt-logo {
            gap: 8px;
          }

          .bwt-logo img {
            width: 52px;
            height: 52px;
          }

          .bwt-logo-text {
            font-size: 17px;
          }

          .bwt-logo-text span {
            font-size: 13px;
          }
        }
      `}</style>

      <header className="bwt-header">
        <div className="bwt-header-inner">
          <Link to="/" className="bwt-logo" onClick={closeMenu}>
            <img
              src="/bwt-logo.webp"
              alt="Baranwal Web & Tech Logo"
              width="75"
              height="75"
              loading="eager"
              fetchPriority="high"
            />

            <div className="bwt-logo-text">
              BARANWAL
              <span>WEB & TECH</span>
            </div>
          </Link>

          <button
            type="button"
            className="bwt-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="bwt-navigation"
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav
            id="bwt-navigation"
            className={`bwt-navigation ${menuOpen ? "menu-open" : ""}`}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="bwt-mobile-quote"
              onClick={closeMenu}
            >
              Get a Quote →
            </Link>
          </nav>

          <Link to="/contact" className="bwt-quote-button">
            Get a Quote →
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;
