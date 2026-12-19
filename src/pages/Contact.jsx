import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SERVICES, SHOP_INFO } from "../data/services";
import { updatePageSEO } from "../utils/seo";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || SERVICES[0].name;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [qty, setQty] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    updatePageSEO({
      title: `Contact & Location | ${SHOP_INFO.name} Printing Press, Dealer Chowk Chainpur & Gonaha`,
      description:
        "Visit Badal Baba Printing Press & Digital Services at Dealer Chowk, Chainpur, Bihar or call 9162506611 / 7762970668 for printing and digital services in Chainpur and Gonaha.",
      path: "/contact"
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Hello ${SHOP_INFO.name} ${SHOP_INFO.subtitle},`,
      `Name: ${name || "-"}`,
      `Phone: ${phone || "-"}`,
      `Service: ${service}`,
      `Quantity / Size: ${qty || "To discuss"}`,
      `Details: ${message || "-"}`
    ].join("\n");

    const url = `https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Contact &amp; Visit Us</h1>
          <p>Reach us at {SHOP_INFO.address} (serving Chainpur &amp; Gonaha) or send your requirement on WhatsApp.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <form className="contact-box" onSubmit={handleSubmit}>
            <h2 style={{ marginTop: 0, color: "#091936" }}>
              Send a Quick Enquiry
            </h2>
            <p style={{ color: "#4b5870", fontSize: "0.96rem", marginTop: "-0.25rem", marginBottom: "1.25rem" }}>
              Fill in your details below to message our shop directly on WhatsApp.
            </p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="c-name">Your Name</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-phone">Mobile Number</label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  placeholder="Enter mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="c-service">Select Service</label>
                <select
                  id="c-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="c-qty">Quantity / Size (Optional)</label>
                <input
                  id="c-qty"
                  type="text"
                  placeholder="e.g., 200 cards / 6x3 ft"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="c-msg">Message / Details</label>
              <textarea
                id="c-msg"
                rows="4"
                placeholder="Write card wording, banner details, or document query..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <button type="submit" className="btn btn-whatsapp">
                Send on WhatsApp
              </button>
              <a href={`tel:+91${SHOP_INFO.phones[0]}`} className="btn btn-outline">
                Call {SHOP_INFO.phones[0]}
              </a>
            </div>
          </form>

          <aside className="contact-info">
            <h2>{SHOP_INFO.name}</h2>
            <p className="tagline">{SHOP_INFO.tagline}</p>

            <div className="info-list">
              <div className="info-item">
                <strong>Shop Location</strong>
                <span>{SHOP_INFO.address} (Serving Chainpur &amp; Gonaha)</span>
              </div>

              <div className="info-item">
                <strong>Call / WhatsApp Numbers</strong>
                <div>
                  <a href={`tel:+91${SHOP_INFO.phones[0]}`}>+91 {SHOP_INFO.phones[0]}</a>
                  <br />
                  <a href={`tel:+91${SHOP_INFO.phones[1]}`}>+91 {SHOP_INFO.phones[1]}</a>
                </div>
              </div>
            </div>

            <iframe
              className="map-embed"
              title="Dealer Chowk, Chainpur, Bihar Location Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Dealer+Chowk+Chainpur+Bihar&output=embed"
            />

            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <a
                href="https://maps.google.com/?q=Dealer+Chowk+Chainpur+Bihar"
                target="_blank"
                rel="noopener"
                className="btn btn-gold"
              >
                Open Directions in Google Maps
              </a>
              <a href={`tel:+91${SHOP_INFO.phones[1]}`} className="btn btn-outline-light">
                Call Alternate: {SHOP_INFO.phones[1]}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
