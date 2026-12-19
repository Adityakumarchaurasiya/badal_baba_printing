import { Link } from "react-router-dom";
import { SHOP_INFO } from "../data/services";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "#fff" }}>
              {SHOP_INFO.name}
            </strong>
            <div style={{ fontSize: "0.84rem", color: "#f5be18", fontWeight: 700, marginTop: "2px" }}>
              {SHOP_INFO.subtitle}
            </div>
            <p style={{ fontSize: "0.88rem", marginTop: "0.5rem", marginBottom: 0, color: "rgba(255,255,255,0.78)" }}>
              Printing press &amp; digital services for Chainpur and Gonaha — Saddi cards, flex banners, PVC ID cards, and online forms.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Location</h3>
            <div className="footer-location-box">
              <p><strong>{SHOP_INFO.address}</strong> (Chainpur &amp; Gonaha)</p>
              <p>
                <a href={`tel:+91${SHOP_INFO.phones[0]}`}>{SHOP_INFO.phones[0]}</a> /{" "}
                <a href={`tel:+91${SHOP_INFO.phones[1]}`}>{SHOP_INFO.phones[1]}</a>
              </p>
              <a
                href="https://maps.google.com/?q=Dealer+Chowk+Chainpur+Bihar"
                target="_blank"
                rel="noopener"
                className="footer-map-link"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Created by rantoai</span>
        </div>
      </div>
    </footer>
  );
}
