"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Cabin } from "next/font/google";
import {
  FiUser,
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";
import "./nav.css";

const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Login ka naya path (saahrauser/login)
const LOGIN_HREF = "/saahrauser/login";

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const menu = [
  { name: "Bestsellers", href: "/bestsellers" },
  { name: "About Us", href: "/about" },
  {
    name: "Designers",
    href: "/designers",
    base: "/designers",
    children: [
      "Ahmev",
      "ATBW",
      "Eeda",
      "Leh Studios",
      "Neora",
      "Nihiraa",
      "Ofrida",
      "Outhouse",
      "Rias Jaipur",
      "Shibui",
      "Sleeplove",
      "POC",
    ],
  },
  {
    name: "Clothing",
    href: "/clothing",
    base: "/clothing",
    children: [
      "All Clothing",
      "Blouses",
      "Co-ordinates",
      "Dresses",
      "Pants",
      "Sleepwear and Loungewear",
      "Jackets/Overlays",
      "Jumpsuits",
      "Kaftans",
      "Skirts",
      "Shirts",
    ],
  },
  {
    name: "Jewellery",
    href: "/jewellery",
    base: "/jewellery",
    children: [
      "Rings",
      "Earrings",
      "Bracelets",
      "Necklace",
      "Cufflinks",
      "Brooch",
      "Hair Pins",
      "Kadas",
    ],
  },
  {
    name: "Clean Beauty",
    href: "/clean-beauty",
    base: "/clean-beauty",
    children: ["Bath & Body", "Face"],
  },
  { name: "Gifting", href: "/gifting" },
  {
    name: "Bags",
    href: "/bags",
    base: "/bags",
    children: ["AirPods Case", "Phone Bags", "All Bags"],
  },
  { name: "#ConsciousEffort India", href: "/conscious-effort" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // drawer
  const [openSub, setOpenSub] = useState(null); // accordion
  const [dbDesigners, setDbDesigners] = useState([]); // (1) NEW: admin wale designers

  const closeAll = () => {
    setOpen(false);
    setOpenSub(null);
  };

  // (2) NEW: DB se designers lao + add hote hi refresh
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/designers", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (alive && Array.isArray(json.designers)) setDbDesigners(json.designers);
      } catch {}
    };
    load();
    window.addEventListener("designers:updated", load);
    return () => {
      alive = false;
      window.removeEventListener("designers:updated", load);
    };
  }, []);

  // Drawer khula ho to page scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Esc se band + desktop size pe aane par band
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeAll();
    const onResize = () => window.innerWidth > 1024 && closeAll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Admin pages par nav nahi dikhana (saare hooks ke BAAD hi rakhna)
  if (pathname === "/admin" || pathname?.startsWith("/admin/")) return null;

  // (3) NEW: Designers ke children me DB wale jod do (duplicate hata ke)
  const finalMenu = menu.map((item) => {
    if (item.name !== "Designers") return item;
    const existing = new Set(item.children.map((c) => slug(c)));
    const extra = dbDesigners.filter((d) => d?.slug && !existing.has(d.slug));
    return { ...item, children: [...item.children, ...extra] };
  });

  return (
    <header className={`header ${cabin.className}`}>
      <div className="topbar">
        <span>Free Shipping In India Above Rs 10,000/-</span>
        <span className="sep">|</span>
        <span>Shipping Worldwide</span>
      </div>

      <div className="main">
        <Link href="/" className="logo" onClick={closeAll}>
          <div className="logoBox">
            <Image
              src="/saahralogo.png"
              alt="Saahra"
              fill
              priority
              sizes="300px"
              className="logoImg"
            />
          </div>
        </Link>

        <div className="icons">
          <Link href={LOGIN_HREF} aria-label="Account" className="hideMobile">
            <FiUser size={20} />
          </Link>
          <button aria-label="Search">
            <FiSearch size={20} />
          </button>
          <Link href="/wishlist" aria-label="Wishlist" className="hideMobile">
            <FiHeart size={20} />
          </Link>
          <Link href="/cart" aria-label="Cart" className="cart">
            <FiShoppingBag size={20} />
            <span className="badge">1</span>
          </Link>

          {/* Hamburger: right side, sirf mobile/tablet pe */}
          <button
            className="menuBtn"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <FiMenu size={26} />
          </button>
        </div>
      </div>

      <nav className={`links ${open ? "show" : ""}`}>
        <button className="closeBtn" onClick={closeAll} aria-label="Close menu">
          <FiX size={28} />
        </button>

        {finalMenu.map((item, i) => (
          <div
            key={item.name}
            className={`item ${item.children ? "hasDrop" : ""} ${
              openSub === i ? "active" : ""
            }`}
          >
            <div className="trigger">
              <Link href={item.href} onClick={closeAll}>
                {item.name}
              </Link>
              {item.children && (
                <button
                  className="chev"
                  aria-label={`Toggle ${item.name}`}
                  aria-expanded={openSub === i}
                  onClick={() => setOpenSub(openSub === i ? null : i)}
                >
                  <FiChevronDown size={20} />
                </button>
              )}
            </div>

            {item.children && (
              <div className="dropdown">
                {/* (4) NEW: string ho ya {name, slug} object, dono chalenge */}
                {item.children.map((c) => {
                  const label = typeof c === "string" ? c : c.name;
                  const path = typeof c === "string" ? slug(c) : c.slug;
                  return (
                    <Link
                      key={path}
                      href={`${item.base}/${path}`}
                      onClick={closeAll}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}

        {/* Sirf mobile drawer me dikhega */}
        <div className="drawerExtra">
          <Link href={LOGIN_HREF} onClick={closeAll}>
            <FiUser size={18} /> Account
          </Link>
          <Link href="/wishlist" onClick={closeAll}>
            <FiHeart size={18} /> Wishlist
          </Link>
        </div>
      </nav>

      {open && <div className="overlay" onClick={closeAll} />}
    </header>
  );
}