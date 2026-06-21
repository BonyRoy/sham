import { useRef } from "react";
import { Gps } from "iconsax-reactjs";
import FooterMap from "./FooterMap";
import "./Footer.css";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Plot%20no%3A%20RTC%2041%2C%20Sohm%20House%20Off%20Thane%20Belapur%20Road%2C%20MIDC%2C%20behind%20Fire%20Brigade%2C%20Sector%208%2C%20MIDC%20Industrial%20Area%2C%20Rabale%2C%20Navi%20Mumbai%2C%20Maharashtra%20400701%2C%20India";

const Footer = () => {
  const mapRef = useRef(null);

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-header">
          <h2 className="footer-title">Contact Us</h2>
          <div className="footer-divider" aria-hidden="true" />
        </div>

        <div className="footer-map-wrap">
          <FooterMap ref={mapRef} />
          <div className="footer-map-actions">
            <button
              type="button"
              className="footer-map-reposition-btn"
              onClick={() => mapRef.current?.reposition()}
              aria-label="Reposition map to office location"
            >
              <Gps size={20} color="currentColor" variant="Linear" />
            </button>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-directions-btn"
            >
              Get Directions
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-contact">
            <h3 className="footer-contact-title">Head Office</h3>
            <p className="footer-contact-line">
              RTC – 41 Soham House, Rabale MIDC, Behind fire brigade, Navi
              Mumbai – 400701
            </p>
            <p className="footer-contact-line">
              <a href="mailto:rabale.support@sohmanalytical.com">
                rabale.support@sohmanalytical.com
              </a>
            </p>
            <p className="footer-contact-line">
              Tel:{" "}
              <a href="tel:+912220871621">022 - 20871621 - 22 - 23 - 24</a>
            </p>
            <p className="footer-contact-line">
              <a href="tel:+918657050311">+91 86570 50311</a>
            </p>
            <p className="footer-contact-id">U74900MH2015PTC277186</p>
          </div>

          <div className="footer-social">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link instagram"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zM17.8 6.3a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link linkedin"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.22 8.5h4.56V23H.22V8.5zM8.5 8.5h4.37v1.98h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7v7.88H17.9v-6.99c0-1.67-.03-3.81-2.32-3.81-2.32 0-2.68 1.81-2.68 3.69v6.11H8.5V8.5z" />
              </svg>
            </a>
          </div>
        </div>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Soham Analytical. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
