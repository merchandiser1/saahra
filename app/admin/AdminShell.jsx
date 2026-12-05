"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// public/logo.png  ->  "/logo.png"
const LOGO_SRC = "/Saahralogoblack.png";

const ICONS = {
  home: <path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5" />,
  hanger: (
    <>
      <path d="M12 7.5V6a2 2 0 1 1 2 2" />
      <path d="M12 7.5 3.5 15.2a1.3 1.3 0 0 0 .9 2.3h15.2a1.3 1.3 0 0 0 .9-2.3L12 7.5Z" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15l1.5-2Z" />
      <path d="M10 20.5a2 2 0 0 0 4 0" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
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

function BrandLogo({ className }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <span className="adm-logo">SAAHRA</span>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_SRC}
      alt="Saahra"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [designersOpen, setDesignersOpen] = useState(true);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const onDashboard = pathname === "/admin";
  const onDesigners = pathname.startsWith("/admin/designers");
  const onAll = pathname === "/admin/designers";
  const onAdd = pathname === "/admin/designers/new";

  return (
    <>
      {/* ---------- Sidebar ---------- */}
      <aside className={`adm-sidebar ${drawerOpen ? "is-open" : ""}`}>
        <div className="adm-brand">
          <Link href="/admin" className="adm-brand-link" aria-label="Saahra Admin home">
            <BrandLogo className="adm-brand-img" />
          </Link>
          <span className="adm-brand-sub">Admin Panel</span>
          <button
            type="button"
            className="adm-icon-btn adm-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav className="adm-nav" aria-label="Admin navigation">
          <Link href="/admin" className={`adm-nav-item ${onDashboard ? "is-active" : ""}`}>
            <Icon name="home" size={22} />
            <span>Dashboard</span>
          </Link>

          <button
            type="button"
            className={`adm-nav-item adm-nav-toggle ${onDesigners ? "is-active" : ""}`}
            onClick={() => setDesignersOpen((v) => !v)}
            aria-expanded={designersOpen}
          >
            <Icon name="hanger" size={22} />
            <span>Designers</span>
            <Icon
              name="chevronDown"
              size={18}
              className={`adm-chev ${designersOpen ? "is-up" : ""}`}
            />
          </button>

          {designersOpen && (
            <div className="adm-subnav">
              <Link href="/admin/designers" className={`adm-sub-item ${onAll ? "is-active" : ""}`}>
                All Designers
              </Link>
              <Link href="/admin/designers/new" className={`adm-sub-item ${onAdd ? "is-active" : ""}`}>
                Add Designer
              </Link>
            </div>
          )}
        </nav>

        <div className="adm-side-card">
          <Icon name="hanger" size={40} strokeWidth={1.1} className="adm-side-card-icon" />
          <div>
            <strong>Saahra Admin</strong>
            <p>Manage designers and products</p>
          </div>
        </div>
      </aside>

      {drawerOpen && (
        <button
          type="button"
          className="adm-backdrop"
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* ---------- Main ---------- */}
      <div className="adm-main">
        <header className="adm-topbar">
          <button
            type="button"
            className="adm-icon-btn adm-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
          >
            <Icon name="menu" />
          </button>

          <Link href="/admin" className="adm-mobile-logo" aria-label="Saahra Admin home">
            <BrandLogo className="adm-mobile-logo-img" />
          </Link>

          <label className="adm-search adm-topsearch">
            <Icon name="search" size={20} />
            <input type="search" placeholder="Search designers, products, SKUs..." />
          </label>

          <div className="adm-top-right">
            <button type="button" className="adm-icon-btn adm-bell" aria-label="Notifications">
              <Icon name="bell" size={22} />
              <span className="adm-dot" />
            </button>

            <button type="button" className="adm-user">
              <span className="adm-avatar">A</span>
              <span className="adm-user-name">Admin</span>
              <Icon name="chevronDown" size={16} />
            </button>
          </div>
        </header>

        <div className="adm-content">{children}</div>
      </div>
    </>
  );
}