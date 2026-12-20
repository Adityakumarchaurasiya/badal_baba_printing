import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SHOP_INFO } from "../data/services";
import { updatePageSEO } from "../utils/seo";

export default function About() {
  useEffect(() => {
    updatePageSEO({
      title: `About Owner & Work | ${SHOP_INFO.name} Printing Press, Dealer Chowk Chainpur & Gonaha`,
      description:
        "Learn about Badal Baba Printing Press & Digital Services at Dealer Chowk, Chainpur, Bihar. Serving Chainpur and Gonaha with quality wedding cards, flex banners, PVC ID cards, and digital services.",
      path: "/about"
    });
  }, []);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>About Us</h1>
          <p>Meet our shop at {SHOP_INFO.address} serving Chainpur and Gonaha.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-owner-grid">
          <div className="owner-frame animate-fade-up">
            <img
              src="assets\WhatsApp Image 2026-12-19 at 5.23.47 PM.jpeg"
              alt="Owner of Badal Baba Printing Press and Digital Services in Chainpur"
            />
            <div className="owner-caption">
              <strong>{SHOP_INFO.name}</strong>
              <span>Owner &amp; Founder · {SHOP_INFO.address}</span>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-1">
            <span className="eyebrow" style={{ background: "#f4f7fc", color: "#091936", borderColor: "#d3cab6" }}>
              {SHOP_INFO.tagline}
            </span>
            <h2 style={{ color: "#091936", marginTop: 0, fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)" }}>
              Personal Care on Every Print &amp; Form
            </h2>
            <p style={{ color: "#4b5870" }}>
              Welcome to <strong>{SHOP_INFO.name} {SHOP_INFO.subtitle}</strong> at <strong>{SHOP_INFO.address}</strong>. Every wedding invitation, religious pamphlet, flex banner, and online application is handled personally with care—from checking Hindi &amp; English spellings to delivering crisp, clean final prints.
            </p>
            <p style={{ color: "#4b5870" }}>
              We built this shop so families, students, and local businesses in Chainpur and Gonaha never have to run to multiple places for printing and digital paperwork. You get honest pricing, helpful counter guidance, and reliable turnaround under one roof.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.35rem" }}>
              <Link to="/services" className="btn btn-gold">
                Explore All 26 Services
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Visit or Call Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="section-header">
            <h2>About Our Work</h2>
            <p>Three focused areas where we deliver sharp quality and fair local rates.</p>
          </div>

          <div className="grid-3">
            <article className="work-card">
              <h3>1. Wedding &amp; Religious Cards</h3>
              <p>
                Traditional Saddi cards, designer wedding invitations, Ashtayam, Hanuman Aradhana, and puja cards with clean Hindi &amp; English proofreading before printing.
              </p>
            </article>

            <article className="work-card">
              <h3>2. Flex, Visiting &amp; PVC Printing</h3>
              <p>
                Bright weather-ready flex banners for shops and events, matte/glossy visiting and business cards, durable PVC &amp; ID cards, and everyday colour or B&amp;W prints.
              </p>
            </article>

            <article className="work-card">
              <h3>3. Digital &amp; Citizen Assistance</h3>
              <p>
                Guided help with Aadhaar, PAN, Voter, Ration, Ayushman &amp; Labour cards, Caste/Income/Residential certificates, online forms, and Hindi/English typing.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
