"use client";
import { useRef } from "react";
import Link from "next/link";
import "./home.css";

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/* Images abhi public ki s1..s5.webp se cycle ho rahi hain.
   Apni images ka path yahan badal dena, jaise "/products/chloe.webp" */
const img = (i) => `/s${(i % 5) + 1}.webp`;

const newIn = [
  { name: "Chloe - Oval", price: "Rs. 2,200.00" },
  { name: "Corolla", price: "Rs. 4,300.00" },
  { name: "The Confessions Choker in Icy Blue", price: "Rs. 9,500.00" },
  { name: "The Koko Runway Klutch in Cosmos Black", price: "Rs. 42,000.00" },
  { name: "Asparagus Green Co-ord Set", price: "Rs. 12,990.00" },
  { name: "Bloom Barrel Pant", price: "Rs. 8,500.00" },
  { name: "Bloom Top", price: "Rs. 7,500.00" },
];

const trending = [
  { name: "The Koko Runway Klutch in Cosmos Black", price: "Rs. 42,000.00" },
  { name: "Asparagus Green Co-ord Set", price: "Rs. 12,990.00" },
  { name: "Bloom Barrel Pant", price: "Rs. 8,500.00" },
  { name: "Bloom Top", price: "Rs. 7,500.00" },
  { name: "Bookmark Grid Kurta", price: "Rs. 9,500.00" },
  { name: "Dia Dress", price: "Rs. 26,700.00" },
  { name: "Dusk Leaf Culottes", price: "Rs. 8,500.00" },
  { name: "Dusk Leaf Shirt", price: "Rs. 10,500.00" },
  { name: "Earth crest cord - set", price: "Rs. 14,200.00" },
  { name: "Gather Shirt", price: "Rs. 5,990.00" },
  { name: "Gather Short Dress", price: "Rs. 7,990.00" },
  { name: "Hazel Classic Shirt", price: "Rs. 8,500.00" },
  { name: "Ivory-Tiffany Blue Panel Maxi Dress", price: "Rs. 11,990.00" },
  { name: "Koko Conch Shell Earrings", price: "Rs. 10,500.00" },
  { name: "Koko Embellised Klutch in Champagne Sand", price: "Rs. 69,500.00" },
  { name: "Lara Dress", price: "Rs. 32,500.00" },
  { name: "Laranya", price: "Rs. 2,800.00" },
  { name: "Le Palm Serefina Earcuffs", price: "Rs. 12,500.00" },
  { name: "Leapord Crystal Drop Earrings", price: "Rs. 16,500.00" },
  { name: "Line ear cuffs", price: "Rs. 2,100.00" },
];

const categories = [
  { name: "Womenswear", href: "/clothing" },
  { name: "Bags", href: "/bags" },
  { name: "Jewellery", href: "/jewellery" },
  { name: "Sleepwear", href: "/clothing/sleepwear-and-loungewear" },
];

const brands = [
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
];

const people = [
  "Dia Mirza",
  "Nikhil Mehra",
  "Bandana Tewari",
  "Shani Himanshu",
  "David Abraham",
  "Yogesh Chaudhary",
  "Anjul Bhandari",
  "Nand Kishore Chaudhary",
  "Gaurav Jai Gupta",
  "Rahul Mishra",
  "Amit Aggarwal",
  "Sujata Assomull",
  "Anita Dongre",
  "Archana Rao",
  "Aisha Rao",
  "Mrunalini Rao",
  "Gaurang Shah",
];

/* Logos public/press/ folder mein rakho. Image na ho to naam text mein dikh jayega */
const press = [
  { name: "The Telegraph", src: "/press/telegraph.png" },
  { name: "The Times of India", src: "/press/toi.png" },
  { name: "NDTV", src: "/press/ndtv.png" },
];

const marqueeText =
  "RESPONSIBLE • HANDCRAFTED • CLOSED LOOP • CIRCULAR • CLIMATE POSITIVE • COMMUNITY • ";

/* ---------- Reusable slider ---------- */
function Slider({ children }) {
  const ref = useRef(null);
  const scroll = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div className="hm-sliderWrap">
      <button
        className="hm-arrow hm-left"
        onClick={() => scroll(-1)}
        aria-label="Previous"
      >
        ‹
      </button>
      <div className="hm-track" ref={ref}>
        {children}
      </div>
      <button
        className="hm-arrow hm-right"
        onClick={() => scroll(1)}
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}

function ProductCard({ p, i }) {
  return (
    <Link href={`/products/${slug(p.name)}`} className="hm-card">
      <div className="hm-cardImg">
        <img src={img(i)} alt={p.name} loading="lazy" />
      </div>
      <p className="hm-cardName">{p.name}</p>
      <p className="hm-cardPrice">{p.price}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="hm">
      {/* 1. HERO */}
      <section className="hm-hero">
        <video
          className="hm-heroVideo"
          src="/saahraVideo.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hm-heroOverlay" />
        <div className="hm-heroText">
          <h1>Consciously crafted fashion</h1>
          <p>
            Established in 2016, SAAHRA is India's first and leading destination
            for conscious design.
          </p>
          <Link href="/bestsellers" className="hm-btn hm-btnLight">
            Shop Bestsellers
          </Link>
        </div>
      </section>

      {/* 2. MARQUEE */}
      <div className="hm-marquee">
        <div className="hm-marqueeInner">
          {[0, 1, 2, 3].map((n) => (
            <span key={n}>{marqueeText}</span>
          ))}
          {[0, 1, 2, 3].map((n) => (
            <span key={`b${n}`}>{marqueeText}</span>
          ))}
        </div>
      </div>

      {/* 3. NEW IN */}
      <section className="hm-section">
        <div className="hm-head">
          <h2>New In</h2>
          <p>New arrivals curated from design houses - added Monday to Saturday.</p>
          <Link href="/new-in" className="hm-btn hm-btnDark">
            Shop New In
          </Link>
        </div>
        <Slider>
          {newIn.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i} />
          ))}
        </Slider>
      </section>

      {/* 4. CATEGORY TILES */}
      <section className="hm-tiles">
        {categories.map((c, i) => (
          <Link key={c.name} href={c.href} className="hm-tile">
            <img src={img(i + 1)} alt={c.name} loading="lazy" />
            <span>{c.name}</span>
          </Link>
        ))}
      </section>

      {/* 5. SPOTLIGHT BANNER */}
      <section className="hm-banner">
        <img src={img(2)} alt="Traditional wear" loading="lazy" />
        <div className="hm-bannerOverlay" />
        <div className="hm-bannerText">
          <h2>Spotlighting Traditional Wear</h2>
          <p>
            Shop for an upcoming gathering to everyday kurta-sets curated for
            you!
          </p>
          <Link href="/clothing" className="hm-btn hm-btnLight">
            Shop the edit
          </Link>
        </div>
      </section>

      {/* 6. TRENDING */}
      <section className="hm-section">
        <div className="hm-head">
          <h2>Trending this week</h2>
          <p>
            Top selling outfits which are back in stock now! Get your hands on
            limited pieces!
          </p>
        </div>
        <Slider>
          {trending.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i + 2} />
          ))}
        </Slider>
      </section>

      {/* 7. BESTSELLERS / BRANDS */}
      <section className="hm-section">
        <div className="hm-head">
          <h2>Shop Bestsellers</h2>
          <p>Discover brands which are customer favourites</p>
        </div>
        <Slider>
          {brands.map((b, i) => (
            <Link key={b} href={`/designers/${slug(b)}`} className="hm-card">
              <div className="hm-cardImg">
                <img src={img(i + 3)} alt={b} loading="lazy" />
              </div>
              <p className="hm-cardName hm-center">{b}</p>
            </Link>
          ))}
        </Slider>
      </section>

      {/* 8. CONSCIOUS EFFORT */}
      <section className="hm-ce">
        <div className="hm-head hm-headLight">
          <h2>#ConsciousEffort India completes 10 years this year!</h2>
          <p>
            Watch the impact led in a decade by India's largest IP for conscious
            design.
          </p>
        </div>
        <Slider>
          {people.map((n, i) => (
            <div key={n} className="hm-card hm-cardLight">
              <div className="hm-cardImg hm-portrait">
                <img src={img(i + 1)} alt={n} loading="lazy" />
              </div>
              <p className="hm-cardName hm-center">{n}</p>
            </div>
          ))}
        </Slider>
        <div className="hm-center hm-ceBtn">
          <Link href="/conscious-effort" className="hm-btn hm-btnLight">
            Go to #ConsciousEffort India
          </Link>
        </div>
      </section>

      {/* 9. AS SEEN IN */}
      <section className="hm-press">
        <h2>As Seen In</h2>
        <div className="hm-pressRow">
          {press.map((p) => (
            <div key={p.name} className="hm-pressItem">
              <img
                src={p.src}
                alt={p.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "block";
                }}
              />
              <span className="hm-pressText">{p.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}