const SITE_URL = import.meta.env.VITE_SITE_URL || "https://badal-baba-printing.onrender.com";

export function updatePageSEO({ title, description, path = "/" }) {
  document.title = title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };

  const fullUrl = `${SITE_URL.replace(/\/$/, "")}${path}`;
  setMeta('meta[name="description"]', "content", description);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", description);
  setMeta('meta[property="og:url"]', "content", fullUrl);
  setMeta('link[rel="canonical"]', "href", fullUrl);
}
