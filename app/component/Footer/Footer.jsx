"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Footer.css";

const saahraLinks = [
  { label: "About Us", href: "/about" },
  { label: "Press", href: "/press" },
  { label: "Pre-Order", href: "/pre-order" },
  { label: "Stock With Us", href: "/stock-with-us" },
  { label: "FAQ's", href: "/faq" },
  { label: "Customer Care", href: "/customer-care" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Careers", href: "/careers" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund Policy", href: "/refund-policy" },
];

const infoLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Returns & Exchange", href: "/returns-exchange" },
  { label: "Sustainability Policy", href: "/sustainability-policy" },
  { label: "Eligibility to Purchase", href: "/eligibility" },
  { label: "Corporate Consultancy", href: "/corporate-consultancy" },
];

const payments = ["amex", "diners", "discover", "jcb", "mastercard", "visa"];

export default function Footer() {
  const pathname = usePathname();

  const handleSubmit = (e) => {
    e.preventDefault();
    // yahan apna newsletter API call laga sakti ho
    alert("Thanks for subscribing!");
    e.target.reset();
  };

  // Admin pages par footer (aur WhatsApp button) nahi dikhana
  if (pathname === "/admin" || pathname?.startsWith("/admin/")) return null;

  return (
    <footer className="footer">
      <div className="footerGrid">
        {/* Column 1 */}
        <div className="footerCol">
          <h4 className="footerHeading">SAAHRA</h4>
          <ul>
            {saahraLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 */}
        <div className="footerCol">
          <h4 className="footerHeading">USEFUL INFORMATION</h4>
          <ul>
            {infoLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footerCol">
          <h4 className="footerHeading">STAY IN TOUCH</h4>
          <div className="footerText">
            <p>
              Email us at <a href="mailto:info@saahra.com">info@saahra.com</a>{" "}
              or please reach out to <a href="tel:+919871110063">(+91) 9871110063</a>
            </p>
            <p>
              Follow us to learn about what's new in-store, latest offers and
              sustainability news.
            </p>
          </div>
          <div className="socials">
            <a href="https://facebook.com" target="_blank" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 4 */}
        <div className="footerCol">
          <h4 className="footerHeading">NEWSLETTER</h4>
          <p className="footerText">
            Subscribe to become a member of our conscious community to be the
            first to know.
          </p>
          <form className="newsletter" onSubmit={handleSubmit}>
            <input type="email" required aria-label="Email" />
            <button type="submit">JOIN</button>
          </form>
        </div>
      </div>

      <div className="footerBottom">
        <span>© SAAHRA 2026</span>
        <div className="payments">
          {payments.map((p) => (
            <img key={p} src={`/payments/${p}.png`} alt={p} />
          ))}
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        className="whatsapp"
        href="https://wa.me/919871110063"
        target="_blank"
        aria-label="WhatsApp"
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff">
          <path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 0 0 20.5 3.5zM12 20a8.9 8.9 0 0 1-4.5-1.2l-.3-.2-2.8.7.8-2.7-.2-.3A8.9 8.9 0 1 1 12 20zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.1c-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.6 1 2.8.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z" />
        </svg>
      </a>
    </footer>
  );
}