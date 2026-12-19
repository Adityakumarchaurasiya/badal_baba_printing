import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORIES, SERVICES, SHOP_INFO } from "../data/services";
import { updatePageSEO } from "../utils/seo";

const CATEGORY_LABELS = {
  wedding: "Wedding & Religious",
  printing: "Printing & Cards",
  digital: "Digital & ID Assistance"
};

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const [category, setCategory] = useState(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : "all"
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    updatePageSEO({
      title: `26 Printing & Digital Services | ${SHOP_INFO.name}, Chainpur & Gonaha`,
      description:
        "Browse all 26 printing and digital services at Badal Baba Printing Press, Dealer Chowk, Chainpur: wedding/Saddi cards, flex banners, PVC ID cards, Aadhaar, PAN, certificates, and typing for Chainpur & Gonaha.",
      path: "/services"
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const handleCategoryChange = (id) => {
    setCategory(id);
    if (id === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: id });
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Our Services</h1>
          <p>Browse all 26 printing press and digital services at {SHOP_INFO.address} for Chainpur &amp; Gonaha.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-controls">
            <input
              type="search"
              className="search-input"
              placeholder="Search services (e.g., Wedding Card, Flex, PAN, Hindi Typing)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search services"
            />

            <div className="filter-tabs" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`tab-btn ${category === cat.id ? "active" : ""}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <select
              className="filter-select"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              aria-label="Filter service category"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ padding: "2rem", textAlign: "center" }}>
              <h3>No matching service found</h3>
              <p>Try another keyword or show all services.</p>
              <div style={{ marginTop: "1rem" }}>
                <button
                  type="button"
                  className="btn btn-navy btn-sm"
                  onClick={() => {
                    setQuery("");
                    handleCategoryChange("all");
                  }}
                >
                  Show All Services
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((service) => (
                <article key={service.id} className="service-card" data-cat={service.category}>
                  <div className="service-thumb">
                    <img src={service.image} alt={`${service.name} at ${SHOP_INFO.name} Printing Press, Chainpur`} loading="lazy" />
                    <span className="service-badge">{CATEGORY_LABELS[service.category]}</span>
                  </div>
                  <div className="service-content">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <div style={{ marginTop: "0.4rem" }}>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.name)}`}
                        className="btn btn-navy btn-sm"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <p className="note-box">
            Note: Government ID and certificate services are provided as online application and printing assistance, subject to official portal rules and verification.
          </p>
        </div>
      </section>
    </>
  );
}
