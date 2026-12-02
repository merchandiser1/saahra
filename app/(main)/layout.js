import Nav from "../component/nav/Nav";
import Footer from "../component/Footer/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}