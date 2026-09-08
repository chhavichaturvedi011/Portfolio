const API_BASE = (import.meta.env.VITE_API_URL || "https://portfolio-jgl7.onrender.com").replace(/\/$/, "");

function getOrCreate(key, storage) {
  let value = storage.getItem(key);
  if (!value) {
    value = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    storage.setItem(key, value);
  }
  return value;
}

export function getVisitorId() {
  return getOrCreate("portfolio_visitor_id", localStorage);
}

export function getSessionId() {
  return getOrCreate("portfolio_session_id", sessionStorage);
}

export async function trackPortfolioVisit() {
  const sentKey = "portfolio_visit_sent";
  if (sessionStorage.getItem(sentKey)) return;

  const payload = {
    visitorId: getVisitorId(),
    sessionId: getSessionId(),
    page: `${window.location.pathname}${window.location.search}`,
    referrer: document.referrer || "direct",
  };

  try {
    const response = await fetch(`${API_BASE}/api/analytics/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    if (response.ok) sessionStorage.setItem(sentKey, "1");
  } catch {
    // Analytics must never break the portfolio UI.
  }
}

export async function sendProjectEnquiry(form) {
  const response = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...form, visitorId: getVisitorId() }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Unable to send your enquiry right now.");
  return data;
}

export async function getAdminStats(adminKey) {
  const response = await fetch(`${API_BASE}/api/admin/stats`, {
    headers: { "x-admin-key": adminKey },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Unable to load admin analytics.");
  return data;
}

export async function sendQuickLead(email, source = "portfolio") {
  const response = await fetch(`${API_BASE}/api/contact/quick-lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      source,
      visitorId: getVisitorId(),
      page: `${window.location.pathname}${window.location.search}`,
      referrer: document.referrer || "direct",
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Unable to save your email right now.");
  return data;
}

