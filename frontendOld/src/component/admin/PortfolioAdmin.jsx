import React, { useEffect, useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaSyncAlt, FaUsers, FaChartLine, FaPaperPlane } from "react-icons/fa";
import { getAdminStats } from "../../services/portfolioApi";
import "./portfolioAdmin.css";

export default function PortfolioAdmin() {
  const [key, setKey] = useState(() => sessionStorage.getItem("portfolio_admin_key") || "");
  const [draftKey, setDraftKey] = useState(key);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async (adminKey = key) => {
    if (!adminKey) return;
    setLoading(true);
    setError("");
    try {
      const result = await getAdminStats(adminKey);
      setData(result);
      setKey(adminKey);
      sessionStorage.setItem("portfolio_admin_key", adminKey);
    } catch (err) {
      setData(null);
      setError(err.message || "Unable to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (key) load(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!key || (!data && error)) {
    return (
      <main className="portfolio-admin-login">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            load(draftKey.trim());
          }}
        >
          <span>Private portfolio analytics</span>
          <h1>Admin access</h1>
          <p>Enter the ADMIN_API_KEY configured on your backend.</p>
          <input
            type="password"
            value={draftKey}
            onChange={(e) => setDraftKey(e.target.value)}
            placeholder="Admin API key"
            autoComplete="current-password"
          />
          <button disabled={loading || !draftKey.trim()}>{loading ? "Checking…" : "Open analytics"}</button>
          {error && <small>{error}</small>}
        </form>
      </main>
    );
  }

  const stats = data?.stats || {};
  const enquiries = data?.recentEnquiries || [];

  return (
    <main className="portfolio-admin">
      <header>
        <div>
          <span>Private dashboard</span>
          <h1>Portfolio analytics</h1>
          <p>Anonymous visit counts plus people who voluntarily submitted an enquiry.</p>
        </div>
        <button onClick={() => load()} disabled={loading}><FaSyncAlt /> {loading ? "Refreshing" : "Refresh"}</button>
      </header>

      <section className="portfolio-admin__stats">
        <article><FaChartLine /><div><b>{stats.totalVisits ?? 0}</b><span>Total visits</span></div></article>
        <article><FaUsers /><div><b>{stats.uniqueVisitors ?? 0}</b><span>Unique visitors</span></div></article>
        <article><FaPaperPlane /><div><b>{stats.enquiries ?? 0}</b><span>Enquiries</span></div></article>
        <article><div className="portfolio-admin__percent">%</div><div><b>{stats.conversionRate ?? 0}%</b><span>Visit → enquiry</span></div></article>
      </section>

      <section className="portfolio-admin__panel">
        <div className="portfolio-admin__panel-head">
          <div><span>Leads</span><h2>Recent enquiries</h2></div>
          <small>Only visitors who submit their details can be contacted.</small>
        </div>

        <div className="portfolio-admin__table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Project</th><th>Email</th><th>Phone</th><th>Date</th><th>Contact</th></tr></thead>
            <tbody>
              {enquiries.length ? enquiries.map((item) => (
                <tr key={item._id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.projectType || "—"}</td>
                  <td>{item.email}</td>
                  <td>{item.phone || "—"}</td>
                  <td>{new Date(item.createdAt).toLocaleString()}</td>
                  <td className="portfolio-admin__actions">
                    <a href={`mailto:${item.email}`} aria-label={`Email ${item.name}`}><FaEnvelope /></a>
                    {item.phone ? <a href={`tel:${item.phone}`} aria-label={`Call ${item.name}`}><FaPhoneAlt /></a> : null}
                  </td>
                </tr>
              )) : <tr><td colSpan="6" className="portfolio-admin__empty">No enquiries yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
