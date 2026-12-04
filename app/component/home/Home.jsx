"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Playfair_Display, Cabin } from "next/font/google";
import "./home.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--hm-serif" });
const cabin = Cabin({ subsets: ["latin"], variable: "--hm-sans" });

/* ===== Demo content: apna content yahan badlein ===== */
const BRAND = "Your Brand";
const HANDLE = "SaahraOfficial"; // gallery heading wala handle

/* ===== MEDIA: sirf yahan file ke naam likhein =====
   File "public" folder mein save karein, phir naam "/" ke saath likhein, jaise "/bag.webp".
   "" ka matlab: abhi file nahi hai, kaala box dikhega. */
const MEDIA = {
  video1: "/saahraVideo.mp4", // upar wali video
  video2: "/saahraVideo2.mp4", // neeche wali video
  newIn: ["/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp", "/s1.webp", "/s2.webp", "/s3.webp"],
  categories: ["/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp"], // Womenswear, Bags, Jewellery, Sleepwear
  spotlight: "/s3.webp",
  duo: ["/s4.webp", "/s5.webp"], // do badi images
  trending: ["/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp", "/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp"],
  labels: ["/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp", "/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp"],
  people: ["/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp", "/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp", "/s1.webp", "/s2.webp"], // gol images
  gallery: ["/s1.webp", "/s2.webp", "/s3.webp", "/s4.webp", "/s5.webp", "/s1.webp", "/s2.webp"], // Follow wali strip
  press: ["/logo1.jpeg", "/logo2.jpeg", "/logo3.jpeg", "/logo4.jpeg", "/logo5.jpeg", "/logo6.jpeg"], // As Seen In logos
};

// khali naam ke liye kaali image
const BLACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10'/%3E%3C/svg%3E";
const img = (name) => name || BLACK;

const list = (label, count) =>
  Array.from({ length: count }, (_, i) => `${label} ${i + 1}`);

const newIn = list("New Product", 8);
const trending = list("Trending Product", 10);
const collections = list("Label", 10);
const people = list("Member", 12);
const gallery = list("Look", 7);
const press = ["Vogue India", "Harper's Bazaar", "Platform", "The Telegraph", "The Times of India", "NDTV"];
const categories = ["Womenswear", "Bags", "Jewellery", "Sleepwear"];
const words = ["Responsible", "Handcrafted", "Closed Loop", "Circular", "Climate Positive", "Community"];

/* ===== Reusable slider (arrows upar ya neeche) ===== */
function Slider({ children, className = "", footer, auto = false }) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  // cards sirf browser mein load hone ke baad render hote hain (extension wala hydration error nahi aata)
  useEffect(() => setMounted(true), []);

  const scroll = (dir) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  // auto scroll: har 3 second mein ek card, end par wapas shuru; mouse/focus par ruk jata hai
  useEffect(() => {
    if (!mounted || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const el = ref.current;
      if (!el || !el.firstElementChild || el.parentElement.matches(":hover, :focus-within")) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      const step = el.firstElementChild.offsetWidth + 12;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(timer);
  }, [auto, mounted]);

  return (
    <div className={`hm-slider ${className}`}>
      <div className="hm-track" ref={ref}>
        {mounted ? children : null}
      </div>
      <div className="hm-controls">
        <div>{footer}</div>
        <div className="hm-arrows">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous">‹</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next">›</button>
        </div>
      </div>
    </div>
  );
}

/* ===== Product / collection card ===== */
function Card({ name, src, price }) {
  return (
    <div className="hm-card">
      <div className="hm-cardImg">
        <img src={img(src)} alt={name} loading="lazy" />
      </div>
      <p className="hm-cardName">{name}</p>
      {price && <p className="hm-price">{price}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div className={`hm ${playfair.variable} ${cabin.variable}`}>
      {/* ===== 1. Top video ===== */}
      <section className="hm-video">
        <video src={MEDIA.video1} autoPlay muted loop playsInline />
      </section>

      {/* ===== 2. Intro text (video ke neeche) ===== */}
      <section className="hm-intro">
        <h1>Consciously crafted fashion</h1>
        <p>
          {BRAND} is a <em>demo</em> destination for <em>conscious</em> design.
        </p>
        <Link href="/bestsellers" className="hm-link">Shop Bestsellers</Link>
      </section>

      {/* ===== 3. Moving strip ===== */}
      <div className="hm-marquee">
        <div className="hm-marqueeInner">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
      </div>

      {/* ===== 4. New In: left text, right slider ===== */}
      <section className="hm-section hm-newIn">
        <div className="hm-newText">
          <h2>New In</h2>
          <p>New arrivals <em>curated</em> from design houses.</p>
          <Link href="/new-in" className="hm-btn">Shop New In</Link>
        </div>
        <Slider className="hm-four" auto>
          {newIn.map((n, i) => (
            <Card key={n} name={n} src={MEDIA.newIn[i]} price="Rs. 0,000.00" />
          ))}
        </Slider>
      </section>

      {/* ===== 5. Category grid (2 x 2) ===== */}
      <section className="hm-section hm-categories">
        {categories.map((c, i) => (
          <div key={c} className="hm-category" suppressHydrationWarning>
            <img src={img(MEDIA.categories[i])} alt={c} loading="lazy" />
            <Link href="/clothing" className="hm-btn">{c}</Link>
          </div>
        ))}
      </section>

      {/* ===== 6. Spotlight: image left, text right ===== */}
      <section className="hm-spotlight" suppressHydrationWarning>
        <img src={img(MEDIA.spotlight)} alt="Traditional wear" loading="lazy" />
        <div>
          <span>Spotlighting</span>
          <h2>Traditional Wear</h2>
          <p>From festive gatherings to everyday kurta sets.</p>
          <Link href="/clothing" className="hm-btn">Shop the edit</Link>
        </div>
      </section>

      {/* ===== 7. Trending slider ===== */}
      <section className="hm-section">
        <h2>Trending this week</h2>
        <p>Popular pieces, back in stock.</p>
        <Slider
          className="hm-five"
          footer={<Link href="/bestsellers" className="hm-btn">Shop Bestsellers</Link>}
        >
          {trending.map((n, i) => (
            <Card key={n} name={n} src={MEDIA.trending[i]} price="Rs. 0,000.00" />
          ))}
        </Slider>
      </section>

      {/* ===== 8. Two large images ===== */}
      <section className="hm-duo" suppressHydrationWarning>
        <img src={img(MEDIA.duo[0])} alt="Editorial look 1" loading="lazy" />
        <img src={img(MEDIA.duo[1])} alt="Editorial look 2" loading="lazy" />
      </section>

      {/* ===== 9. Favourite labels slider ===== */}
      <section className="hm-section">
        <h2 className="hm-narrow">
          Discover labels which are customer <em>favourites</em>
        </h2>
        <Slider className="hm-six">
          {collections.map((n, i) => (
            <Card key={n} name={n} src={MEDIA.labels[i]} />
          ))}
        </Slider>
      </section>

      {/* ===== 10. Second video ===== */}
      <section className="hm-story">
        <div className="hm-video">
          <video src={MEDIA.video2} autoPlay muted loop playsInline />
        </div>
      </section>

      {/* ===== 11. Community circles ===== */}
      <section className="hm-section hm-center">
        <p className="hm-note">A short line about your community initiative.</p>
        <h2>#ConsciousEffort India</h2>
        <div className="hm-people">
          <div className="hm-peopleTrack">
            {/* list 2 baar hai taaki loop bina gap ke chale */}
            {[...people, ...people].map((n, i) => (
              <div key={i} className="hm-person" suppressHydrationWarning>
                <img src={img(MEDIA.people[i % people.length])} alt={n} />
                <p>{n}</p>
              </div>
            ))}
          </div>
        </div>
        <Link href="/conscious-effort" className="hm-btn">Explore the community</Link>
      </section>

      {/* ===== 12. Social gallery ===== */}
      <section className="hm-follow">
        <h2>Follow {HANDLE}</h2>
        <div className="hm-gallery">
          <div className="hm-galleryTrack">
            {/* list 4 baar repeat hai taaki loop bina gap ke chale */}
            {[...gallery, ...gallery, ...gallery, ...gallery].map((g, i) => (
              <div key={i} className="hm-galleryItem" suppressHydrationWarning>
                <img src={img(MEDIA.gallery[i % gallery.length])} alt={g} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. Press logos ===== */}
      <section className="hm-press">
        <p>As Seen In</p>
        <div>
          {press.map((p, i) => (
            <span key={p} suppressHydrationWarning>
              <img src={img(MEDIA.press[i])} alt={p} loading="lazy" />
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}