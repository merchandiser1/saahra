"use client";
import { useRef } from "react";
import Link from "next/link";
import { Playfair_Display, Cabin } from "next/font/google";
import "./home.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--hm-serif" });
const cabin = Cabin({ subsets: ["latin"], variable: "--hm-sans" });

/* ===== Demo content: apna content yahan badlein ===== */
const BRAND = "Your Brand";
const HANDLE = "@yourbrand"; // gallery heading wala handle
const VIDEO = "/saahraVideo.mp4";
const img = (i) => `/s${(i % 5) + 1}.webp`;
const list = (label, count) =>
  Array.from({ length: count }, (_, i) => `${label} ${i + 1}`);

const newIn = list("New Product", 8);
const trending = list("Trending Product", 10);
const collections = list("Label", 10);
const people = list("Member", 12);
const gallery = list("Look", 7);
const press = list("Press Logo", 6);
const categories = ["Womenswear", "Bags", "Jewellery", "Sleepwear"];
const words = ["Responsible", "Handcrafted", "Closed Loop", "Circular", "Climate Positive", "Community"];

/* ===== Reusable slider (arrows upar ya neeche) ===== */
function Slider({ children, className = "", footer }) {
  const ref = useRef(null);
  const scroll = (dir) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className={`hm-slider ${className}`}>
      <div className="hm-track" ref={ref}>
        {children}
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
function Card({ name, i, price }) {
  return (
    <div className="hm-card">
      <div className="hm-cardImg">
        <img src={img(i)} alt={name} loading="lazy" />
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
        <video src={VIDEO} autoPlay muted loop playsInline />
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
        <Slider className="hm-four">
          {newIn.map((n, i) => (
            <Card key={n} name={n} i={i} price="Rs. 0,000.00" />
          ))}
        </Slider>
      </section>

      {/* ===== 5. Category grid (2 x 2) ===== */}
      <section className="hm-section hm-categories">
        {categories.map((c, i) => (
          <div key={c} className="hm-category">
            <img src={img(i + 1)} alt={c} loading="lazy" />
            <Link href="/clothing" className="hm-btn">{c}</Link>
          </div>
        ))}
      </section>

      {/* ===== 6. Spotlight: image left, text right ===== */}
      <section className="hm-spotlight">
        <img src={img(2)} alt="Traditional wear" loading="lazy" />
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
            <Card key={n} name={n} i={i + 2} price="Rs. 0,000.00" />
          ))}
        </Slider>
      </section>

      {/* ===== 8. Two large images ===== */}
      <section className="hm-duo">
        <img src={img(3)} alt="Editorial look 1" loading="lazy" />
        <img src={img(4)} alt="Editorial look 2" loading="lazy" />
      </section>

      {/* ===== 9. Favourite labels slider ===== */}
      <section className="hm-section">
        <h2 className="hm-narrow">
          Discover labels which are customer <em>favourites</em>
        </h2>
        <Slider className="hm-six">
          {collections.map((n, i) => (
            <Card key={n} name={n} i={i} />
          ))}
        </Slider>
      </section>

      {/* ===== 10. Second video with big heading ===== */}
      <section className="hm-story">
        <h2>OUR <em>Journey</em></h2>
        <div className="hm-video">
          <video src={VIDEO} autoPlay muted loop playsInline />
        </div>
      </section>

      {/* ===== 11. Community circles ===== */}
      <section className="hm-section hm-center">
        <p className="hm-note">A short line about your community initiative.</p>
        <h2>#OurCommunity</h2>
        <Slider className="hm-six hm-people">
          {people.map((n, i) => (
            <Card key={n} name={n} i={i + 1} />
          ))}
        </Slider>
        <Link href="/conscious-effort" className="hm-btn">Explore the community</Link>
      </section>

      {/* ===== 12. Social gallery ===== */}
      <section className="hm-follow">
        <h2>Follow {HANDLE}</h2>
        <div className="hm-gallery">
          <div className="hm-galleryTrack">
            {/* list 4 baar repeat hai taaki loop bina gap ke chale */}
            {[...gallery, ...gallery, ...gallery, ...gallery].map((g, i) => (
              <div key={i} className="hm-galleryItem">
                <img src={img(i % gallery.length)} alt={g} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. Press placeholders ===== */}
      <section className="hm-press">
        <p>As Seen In</p>
        <div>
          {press.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </section>
    </div>
  );
}