import "./globals.css";
import "lenis/dist/lenis.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import FilterProvider from "./_context/FilterProvider";
import { inter } from "./_lib/font";
import NavProvider from "./_context/NavProvider";
import LenisProvider from "./_components/LenisProvider";
import ScrollToTop from "./_components/ScrollToTop";

export const metadata = {
  title: "Nexamedic |",
  description: "This site is under construction",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="">
      <LenisProvider>
        <body
          className={`${inter.className} bg-background text-darkblue relative overflow-x-hidden antialiased`}
        >
          <NavProvider>
            <Header />
            <FilterProvider>
              <ScrollToTop />
              <main>{children}</main>
            </FilterProvider>
            <Footer />
          </NavProvider>
        </body>
      </LenisProvider>
    </html>
  );
}
