import { Geist, Geist_Mono } from "next/font/google";
import Nav from "./component/nav/Nav";
import Footer from "./component/Footer/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Saahra",
  description: "Saahra - Clothing, Jewellery, Clean Beauty and more",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        suppressHydrationWarning
      >
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}