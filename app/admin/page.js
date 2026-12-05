"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./dashboard.module.css";

const ICONS = {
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
    <span className={styles.logoBox}>
      {d.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.logo} alt={d.name} />
      ) : (
        d.name
      )}
    </span>
  );
}

export default function AdminDashboard() {
  const [data, setData] = useState({ designers: [], stats: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/designers", { cache: "no-store" });
        if (!res.ok) throw new Error("Could not load dashboard data.");
        const json = await res.json();
        if (alive)
          setData({ designers: json.designers || [], stats: json.stats || null });
      } catch (e) {
        if (alive) setError(e.message || "Something went wrong.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const { designers, stats } = data;
  const top = [...designers]
    .sort((a, b) => (b.productsCount || 0) - (a.productsCount || 0))
    .slice(0, 6);
  const maxProducts = Math.max(1, ...top.map((d) => d.productsCount || 0));
  const newest = [...designers]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-title">Dashboard</h1>
          <p className="adm-sub">A quick look at your designers and product catalog.</p>
        </div>
        <Link href="/admin/designers/new" className="adm-btn adm-btn-dark">
          <Icon name="plus" size={20} />
          Add Designer
        </Link>
      </div>

      {error && (
        <div className="adm-alert" role="alert">
          {error}
        </div>
      )}

      <section className={styles.stats} aria-label="Catalog summary">
        {STAT_CARDS.map((s) => (
          <div className={styles.stat} key={s.key}>
            <span className={styles.statIcon}>
              <Icon name={s.icon} size={26} strokeWidth={1.4} />
            </span>
            <div>
              <div className={styles.statNum}>
                {loading ? (
                  <span className={`adm-skel ${styles.skelNum}`} />
                ) : (
                  Number(stats?.[s.key] || 0).toLocaleString("en-IN")
                )}
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </div>
        ))}
      </section>

      <div className={styles.twoCol}>
        <section className="adm-panel">
          <div className={styles.panelHead}>
            <h2>Products by designer</h2>
            <Link href="/admin/designers" className={styles.link}>
              View all
            </Link>
          </div>

          {loading ? (
            <div className={`adm-skel ${styles.skelBlock}`} />
          ) : top.length === 0 ? (
            <p className={styles.mutedText}>No designers yet.</p>
          ) : (
            <ul className={styles.bars}>
              {top.map((d) => (
                <li key={d._id}>
                  <div className={styles.barRow}>
                    <Link href={`/admin/designers/${d._id}/edit`}>{d.name}</Link>
                    <span>
                      {d.productsCount || 0}{" "}
                      <small>({d.publishedCount || 0} published)</small>
                    </span>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{
                        width: `${((d.productsCount || 0) / maxProducts) * 100}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="adm-panel">
          <div className={styles.panelHead}>
            <h2>Newest designers</h2>
          </div>

          {loading ? (
            <div className={`adm-skel ${styles.skelBlock}`} />
          ) : newest.length === 0 ? (
            <p className={styles.mutedText}>Add your first designer to get started.</p>
          ) : (
            <div className={styles.miniStack}>
              {newest.map((d) => (
                <Link
                  href={`/admin/designers/${d._id}/edit`}
                  className={styles.mini}
                  key={d._id}
                >
                  <LogoBox d={d} />
                  <span>
                    <strong>{d.name}</strong>
                    <small>Added {formatDate(d.createdAt)}</small>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}