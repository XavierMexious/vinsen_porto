import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Kerangka halaman: header, isi, footer. Dipakai beranda dan halaman detail.
export default function PageShell({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
