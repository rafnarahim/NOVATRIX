
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import "./Admin.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      const user = sessionData?.session?.user;

      if (sessionError || !user) {
        navigate("/admin", { replace: true });
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await supabase.auth.signOut();
        navigate("/admin", { replace: true });
        return;
      }

      const { data, error: enquiryError } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (!active) return;

      if (enquiryError) {
        setError("Unable to load enquiries. Please try again.");
      } else {
        setEnquiries(data || []);
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [navigate]);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesSearch =
        (item.full_name || "").toLowerCase().includes(search.toLowerCase()) ||
        (item.email || "").toLowerCase().includes(search.toLowerCase()) ||
        (item.service || "").toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || item.service === filter;

      return matchesSearch && matchesFilter;
    });
  }, [enquiries, search, filter]);

  const services = [
    "All",
    ...new Set(enquiries.map((item) => item.service).filter(Boolean)),
  ];

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    const { error: deleteError } = await supabase
      .from("enquiries")
      .delete()
      .eq("id", id);

    if (deleteError) {
      alert("Unable to delete this enquiry.");
      return;
    }

    setEnquiries((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin", { replace: true });
  };

  const today = new Date().toDateString();

  const todayCount = enquiries.filter(
    (item) => new Date(item.created_at).toDateString() === today
  ).length;

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading NOVATRIX dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <span className="dashboard-logo">N.</span>
          <div>
            <strong>NOVATRIX</strong>
            <small>ADMIN PANEL</small>
          </div>
        </div>

        <div className="sidebar-menu">
          <p className="sidebar-heading">MAIN MENU</p>
          <a href="#overview" className="sidebar-link active">
            <span>▦</span> Overview
          </a>
          <a href="#enquiries" className="sidebar-link">
            <span>✉</span> Enquiries
          </a>
        </div>

        <button className="dashboard-logout" onClick={handleLogout}>
          ↗ Sign Out
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-eyebrow">MANAGEMENT</p>
            <h1>Dashboard Overview</h1>
            <p className="dashboard-description">
              Welcome to your NOVATRIX administration panel.
            </p>
          </div>

          <button className="dashboard-logout-mobile" onClick={handleLogout}>
            Sign Out
          </button>
        </header>

        <section className="dashboard-stats" id="overview">
          <div className="stat-card">
            <div className="stat-icon">✉</div>
            <p>Total Enquiries</p>
            <h2>{enquiries.length}</h2>
            <small>All received enquiries</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon">◷</div>
            <p>Today's Enquiries</p>
            <h2>{todayCount}</h2>
            <small>Received today</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon">▤</div>
            <p>Services Requested</p>
            <h2>{new Set(enquiries.map((item) => item.service).filter(Boolean)).size}</h2>
            <small>Different service categories</small>
          </div>
        </section>

        <section className="enquiries-section" id="enquiries">
          <div className="enquiries-heading">
            <div>
              <p className="dashboard-eyebrow">CUSTOMER MANAGEMENT</p>
              <h2>Recent Enquiries</h2>
              <p>View and manage messages submitted through your website.</p>
            </div>
          </div>

          <div className="enquiry-controls">
            <input
              type="search"
              placeholder="Search name, email or service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {services.map((service) => (
                <option key={service} value={service}>
                  {service === "All" ? "All Services" : service}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="dashboard-error">{error}</p>}

          <div className="enquiries-list">
            {filteredEnquiries.length === 0 ? (
              <div className="empty-enquiries">
                <span>✉</span>
                <h3>No enquiries found</h3>
                <p>New customer enquiries will appear here.</p>
              </div>
            ) : (
              filteredEnquiries.map((item) => (
                <article className="enquiry-card" key={item.id}>
                  <div className="enquiry-top">
                    <div>
                      <h3>{item.full_name}</h3>
                      <a href={`mailto:${item.email}`}>{item.email}</a>
                    </div>

                    <button
                      className="delete-enquiry"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>

                  <div className="enquiry-details">
                    <span className="service-tag">{item.service}</span>
                    <span>
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>

                  <p className="enquiry-message">{item.message}</p>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
