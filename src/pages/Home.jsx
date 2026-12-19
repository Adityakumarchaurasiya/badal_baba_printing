import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SHOP_INFO } from "../data/services";
import { updatePageSEO } from "../utils/seo";

export default function Home() {
  useEffect(() => {
    updatePageSEO({
      title: `${SHOP_INFO.name} Printing Press & Cyber Cafe | Dealer Chowk, Chainpur, Gonaha & Raxaul`,
      description:
        "Badal Baba Printing Press & Cyber Cafe at Dealer Chowk, Chainpur, Bihar. Serving Chainpur, Gonaha and Raxaul with Saddi/wedding card printing, Xerox & document prints, flex banners, PVC ID cards, and digital services.",
      path: "/"
    });
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="container hero-split">
          <div className="hero-content">
            <span className="eyebrow animate-fade-up">
              <span className="eyebrow-dot" aria-hidden="true" />
              Dealer Chowk, Chainpur · Serving Gonaha
            </span>

            <h1 className="hero-title animate-fade-up animate-delay-1">
              <span className="gold">{SHOP_INFO.name}</span> Printing Press &amp; Digital Services
            </h1>

            <p className="hero-lead animate-fade-up animate-delay-2">
              Your one-stop printing press &amp; cyber cafe at Dealer Chowk, Chainpur—serving Chainpur, Gonaha, and Raxaul with Saddi &amp; wedding cards, Xerox/photocopy, flex banners, PVC ID cards, Hindi/English typing, and online digital services.
            </p>

            <div className="hero-actions animate-fade-up animate-delay-2">
              <Link to="/services" className="btn btn-gold">
                Explore All 26 Services &rarr;
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact &amp; Visit Us
              </Link>
            </div>

            <div className="hero-metrics animate-fade-up animate-delay-2">
              <div className="metric-item">
                <strong>26+</strong>
                <span>Print &amp; Digital Services</span>
              </div>
              <div className="metric-item">
                <strong>HI / EN</strong>
                <span>Cards &amp; Typing</span>
              </div>
              <div className="metric-item">
                <strong>Fast</strong>
                <span>Counter Support</span>
              </div>
            </div>
          </div>

          <div className="hero-showcase animate-fade-up animate-delay-1">
            <div className="hero-image-box">
              <img
                src="/assets/home-hero-banner.jpg"
                alt="Badal Baba Printing Press and Digital Services Banner"
              />
            </div>
            <div className="hero-showcase-bar">
              <div>
                <span className="showcase-label">Direct Shop Helpline</span>
                <div className="showcase-phones">
                  <a href={`tel:+91${SHOP_INFO.phones[0]}`}>{SHOP_INFO.phones[0]}</a>
                  <span aria-hidden="true">·</span>
                  <a href={`tel:+91${SHOP_INFO.phones[1]}`}>{SHOP_INFO.phones[1]}</a>
                </div>
              </div>
              <a
                href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent("Hello Badal Baba Printing Press, I would like to enquire about a service.")}`}
                target="_blank"
                rel="noopener"
                className="btn btn-whatsapp btn-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-box-section">
        <div className="container">
          <div className="bg-showcase-box animate-fade-up">
            <img
              src="/assets/home-counter.jpg"
              alt="Printing press banners, business cards, and PVC ID cards at Dealer Chowk, Chainpur"
              loading="lazy"
            />
            <div className="bg-showcase-scrim" aria-hidden="true" />
            <div className="bg-showcase-content">
              <h2>Complete Printing &amp; Digital Counter</h2>
              <p>
                Serving families, students, and shops in Chainpur and Gonaha with Saddi cards, flex banners, PVC ID cards, and online forms under one roof at {SHOP_INFO.address}.
              </p>
              <Link to="/services" className="btn btn-gold btn-sm">
                Browse Services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>What We Do</h2>
            <p>Three dedicated counters serving Chainpur and Gonaha smoothly.</p>
          </div>

          <div className="grid-3">
            <article className="card">
              <div className="card-media">
                <img src="/assets/home-wedding.jpg" alt="Traditional Indian wedding and Saddi cards in Chainpur" loading="lazy" />
                <span className="card-pill">6 Services</span>
              </div>
              <div className="card-body">
                <h3>Wedding &amp; Religious Cards</h3>
                <p>
                  Wedding invitations, traditional Saddi cards, Ashtayam, Hanuman Aradhana, and custom occasion cards.
                </p>
                <div className="card-footer">
                  <Link to="/services?category=wedding" className="btn btn-outline btn-sm">
                    View Card Services
                  </Link>
                </div>
              </div>
            </article>

            <article className="card">
              <div className="card-media">
                <img src="/assets/home-flex.jpg" alt="Flex banner printer, business cards, and PVC ID cards" loading="lazy" />
                <span className="card-pill">7 Services</span>
              </div>
              <div className="card-body">
                <h3>Flex, Business &amp; PVC Printing</h3>
                <p>
                  Flex banners, visiting &amp; business cards, PVC &amp; ID cards, plus colour and B&amp;W prints.
                </p>
                <div className="card-footer">
                  <Link to="/services?category=printing" className="btn btn-outline btn-sm">
                    View Print Services
                  </Link>
                </div>
              </div>
            </article>

            <article className="card">
              <div className="card-media">
                <img src="/assets/home-digital.jpg" alt="Digital service desk in Chainpur and Gonaha for online forms" loading="lazy" />
                <span className="card-pill">13 Services</span>
              </div>
              <div className="card-body">
                <h3>Digital &amp; ID Assistance</h3>
                <p>
                  Aadhaar, PAN, Voter, Ration, Ayushman &amp; Labour card help, certificates, online forms, and typing.
                </p>
                <div className="card-footer">
                  <Link to="/services?category=digital" className="btn btn-outline btn-sm">
                    View Digital Services
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
