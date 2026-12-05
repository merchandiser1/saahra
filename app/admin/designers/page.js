
"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import "./designers.css"
const ICONS = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  hanger: (
    <>
      <path d="M12 7.5V6a2 2 0 1 1 2 2" />
      <path d="M12 7.5 3.5 15.2a1.3 1.3 0 0 0 .9 2.3h15.2a1.3 1.3 0 0 0 .9-2.3L12 7.5Z" />
    </>
  ),
  box: (
    <>
      <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" />
      <path d="m4 7.2 8 4.3 8-4.3M12 11.5V21" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.6 2.6L16 9.5" />
    </>
  ),
  docs: (
    <>
      <rect x="8" y="3" width="12" height="15" rx="2" />
      <path d="M16 21H6a2 2 0 0 1-2-2V8M11.5 8h5M11.5 11.5h5" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </>
  ),
  list: (
    <path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4 6.5h.01M4 12h.01M4 17.5h.01" />
  ),
  edit: (
    <>
      <path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      <path d="m18.5 3.5 2 2L12 14l-3 1 1-3 8.5-8.5Z" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  dots: (
    <path
      d="M5 12h.01M12 12h.01M19 12h.01"
      strokeWidth="2.6"
    />
  ),
};

function Icon({ name, size = 20, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {ICONS[name]}
    </svg>
  );
}

const STAT_CARDS = [
  { key: "totalDesigners", label: "Total Designers", icon: "hanger" },
  { key: "totalProducts", label: "Total Products", icon: "box" },
  { key: "publishedProducts", label: "Published Products", icon: "check" },
  { key: "draftProducts", label: "Draft Products", icon: "docs" },
];

const formatDate = (v) =>
  v
    ? new Date(v).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

function LogoBox({ d }) {
  return (
    <span className="adm-logo-box">
      {d.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.logo} alt={d.name} />
      ) : (
        d.name
      )}
    </span>
  );
}

function StatusPill({ status }) {
  const active = status === "active";

  return (
    <span className={`adm-pill ${active ? "is-active" : "is-inactive"}`}>
      <span aria-hidden="true">
        {active ? "\u2713" : "\u2022"}
      </span>
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function RowActions({
  d,
  openId,
  setOpenId,
  onToggle,
  onDelete,
}) {
  const open = openId === d._id;

  return (
    <div className="adm-actions">
      {/* Manage designer and products */}
      <Link
        href={`/admin/designers/${d._id}/edit`}
        className="adm-icon-btn"
        aria-label={`Manage ${d.name} and its products`}
        title="Manage Designer & Products"
      >
        <Icon name="edit" />
      </Link>

      {/* View public designer page */}
      <Link
        href={`/designers/${d.slug}`}
        target="_blank"
        rel="noreferrer"
        className="adm-icon-btn"
        aria-label={`View ${d.name}`}
        title="View Designer"
      >
        <Icon name="eye" />
      </Link>

      <div className="adm-menu-wrap">
        <button
          type="button"
          className="adm-icon-btn"
          aria-label="More actions"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpenId(open ? null : d._id);
          }}
        >
          <Icon name="dots" />
        </button>

        {open && (
          <div
            className="adm-menu"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => onToggle(d)}>
              {d.status === "active"
                ? "Mark inactive"
                : "Mark active"}
            </button>

            <button
              type="button"
              className="is-danger"
              onClick={() => onDelete(d)}
            >
              Delete designer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DesignersPage() {
  const [designers, setDesigners] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("list");
  const [openId, setOpenId] = useState(null);

  // Load designers from existing API
  const loadDesigners = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true);

    try {
      const res = await fetch("/api/admin/designers", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Could not load designers.");
      }

      const json = await res.json();

      setDesigners(json.designers || []);
      setStats(json.stats || null);
      setError("");
    } catch (e) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDesigners(true);
  }, [loadDesigners]);

  // Refresh listing when another page creates or updates a designer
  useEffect(() => {
    const refresh = () => loadDesigners(false);

    window.addEventListener("designers:updated", refresh);

    return () => {
      window.removeEventListener("designers:updated", refresh);
    };
  }, [loadDesigners]);

  // Close action menu when clicking outside
  useEffect(() => {
    const close = () => setOpenId(null);

    document.addEventListener("click", close);

    return () => {
      document.removeEventListener("click", close);
    };
  }, []);

  // Toggle designer status
  const onToggle = async (d) => {
    const next = d.status === "active" ? "inactive" : "active";

    setOpenId(null);

    const previous = designers;

    setDesigners((list) =>
      list.map((x) =>
        x._id === d._id ? { ...x, status: next } : x
      )
    );

    try {
      const res = await fetch(`/api/admin/designers/${d._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: next }),
      });

      if (!res.ok) throw new Error();

      loadDesigners(false);
    } catch {
      setDesigners(previous);
      setError("Could not update the status. Try again.");
    }
  };

  // Delete designer
  const onDelete = async (d) => {
    setOpenId(null);

    if (
      !window.confirm(
        `Delete ${d.name}? This cannot be undone.`
      )
    ) {
      return;
    }

    const previous = designers;

    setDesigners((list) =>
      list.filter((x) => x._id !== d._id)
    );

    try {
      const res = await fetch(`/api/admin/designers/${d._id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error();

      loadDesigners(false);
    } catch {
      setDesigners(previous);
      setError("Could not delete the designer. Try again.");
    }
  };

  // Search, filter and sort
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = designers.filter((d) => {
      const matchQ =
        !q ||
        (d.name || "").toLowerCase().includes(q) ||
        (d.slug || "").toLowerCase().includes(q) ||
        (d.description || "").toLowerCase().includes(q);

      const matchS =
        status === "all" || d.status === status;

      return matchQ && matchS;
    });

    return [...list].sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      if (sort === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sort === "name") {
        return (a.name || "").localeCompare(b.name || "");
      }

      if (sort === "products") {
        return (b.productsCount || 0) - (a.productsCount || 0);
      }

      return 0;
    });
  }, [designers, query, status, sort]);

  const filtering = query.trim() !== "" || status !== "all";

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="adm-crumbs" aria-label="Breadcrumb">
        <Link href="/admin">Admin</Link>
        <Icon name="chevronRight" size={14} />
        <span aria-current="page">Designers</span>
      </nav>

      {/* Page heading */}
      <div className="adm-page-head">
        <div>
          <h1 className="adm-title">Designers</h1>
          <p className="adm-sub">
            Create and manage designers, their brand details and product catalog.
          </p>
        </div>

        <Link
          href="/admin/designers/new"
          className="adm-btn adm-btn-dark"
        >
          <Icon name="plus" size={20} />
          Add Designer
        </Link>
      </div>

      {/* Error message */}
      {error && (
        <div className="adm-alert" role="alert">
          {error}

          <button
            type="button"
            onClick={() => setError("")}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="adm-stats" aria-label="Catalog summary">
        {STAT_CARDS.map((s) => (
          <div className="adm-stat" key={s.key}>
            <span className="adm-stat-icon">
              <Icon
                name={s.icon}
                size={26}
                strokeWidth={1.4}
              />
            </span>

            <div>
              <div className="adm-stat-num">
                {loading ? (
                  <span className="adm-skel adm-skel-num" />
                ) : (
                  Number(stats?.[s.key] || 0).toLocaleString("en-IN")
                )}
              </div>

              <div className="adm-stat-label">
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Designers table and filters */}
      <section className="adm-panel adm-panel-flush">
        <div className="adm-toolbar">
          <label className="adm-search adm-toolbar-search">
            <Icon name="search" size={20} />

            <input
              type="search"
              placeholder="Search designers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="adm-select">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">Status: All</option>
              <option value="active">Status: Active</option>
              <option value="inactive">Status: Inactive</option>
            </select>

            <Icon name="chevronDown" size={16} />
          </div>

          <div className="adm-select">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort designers"
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="name">Sort: Name (A-Z)</option>
              <option value="products">Sort: Most products</option>
            </select>

            <Icon name="chevronDown" size={16} />
          </div>

          <div className="adm-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={view === "grid" ? "is-on" : ""}
              onClick={() => setView("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
            >
              <Icon name="grid" />
            </button>

            <button
              type="button"
              className={view === "list" ? "is-on" : ""}
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
            >
              <Icon name="list" />
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="adm-skel-list">
            {[0, 1, 2, 3].map((i) => (
              <div className="adm-skel adm-skel-row" key={i} />
            ))}
          </div>
        ) : rows.length === 0 ? (
          /* Empty state */
          <div className="adm-empty">
            {filtering ? (
              <>
                <p>No designers match your search.</p>

                <button
                  type="button"
                  className="adm-btn adm-btn-light"
                  onClick={() => {
                    setQuery("");
                    setStatus("all");
                  }}
                >
                  Clear filters
                </button>
              </>
            ) : (
              <>
                <p>
                  No designers yet. Add your first designer to start building the catalog.
                </p>

                <Link
                  href="/admin/designers/new"
                  className="adm-btn adm-btn-dark"
                >
                  <Icon name="plus" size={20} />
                  Add Designer
                </Link>
              </>
            )}
          </div>
        ) : view === "list" ? (
          /* List view */
          <div className="adm-table" role="table" aria-label="Designers">
            <div className="adm-tr adm-thead" role="row">
              <div role="columnheader">Designer</div>
              <div role="columnheader">Description</div>
              <div role="columnheader">Products</div>
              <div role="columnheader">Status</div>
              <div role="columnheader">Created</div>
              <div
                role="columnheader"
                className="adm-th-actions"
              >
                Actions
              </div>
            </div>

            {rows.map((d) => (
              <div className="adm-tr" role="row" key={d._id}>
                <div className="adm-td adm-td-designer" role="cell">
                  <LogoBox d={d} />

                  <span>
                    <strong>{d.name}</strong>
                    <small>/{d.slug}</small>
                  </span>
                </div>

                <div className="adm-td adm-td-desc" role="cell">
                  {d.description}
                </div>

                <div className="adm-td adm-td-products" role="cell">
                  <strong>{d.productsCount || 0}</strong>
                  <small>
                    ({d.publishedCount || 0} Published)
                  </small>
                </div>

                <div className="adm-td" role="cell">
                  <StatusPill status={d.status} />
                </div>

                <div className="adm-td adm-td-date" role="cell">
                  {formatDate(d.createdAt)}
                </div>

                <div className="adm-td adm-td-actions" role="cell">
                  <RowActions
                    d={d}
                    openId={openId}
                    setOpenId={setOpenId}
                    onToggle={onToggle}
                    onDelete={onDelete}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Grid view */
          <div className="adm-cards">
            {rows.map((d) => (
              <article className="adm-dcard" key={d._id}>
                <div className="adm-dcard-top">
                  <LogoBox d={d} />
                  <StatusPill status={d.status} />
                </div>

                <h3>{d.name}</h3>
                <small>/{d.slug}</small>

                <p>{d.description}</p>

                <div className="adm-dcard-foot">
                  <span>
                    <strong>{d.productsCount || 0}</strong> products
                    <small>
                      ({d.publishedCount || 0} published)
                    </small>
                  </span>

                  <RowActions
                    d={d}
                    openId={openId}
                    setOpenId={setOpenId}
                    onToggle={onToggle}
                    onDelete={onDelete}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
