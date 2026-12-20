import { useEffect, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "./astryx-themes";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhySustainable from "./components/whysus";
import Services from "./components/Services";
import Products from "./components/Products";
import Contact from "./components/Contact";

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handleNavigation = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0, behavior: "auto" });
    };

    window.addEventListener("popstate", handleNavigation);
    return () => window.removeEventListener("popstate", handleNavigation);
  }, []);

  useEffect(() => {
    if (window.location.hash && pathname === "/") {
      const target = document.querySelector(window.location.hash);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, [pathname]);

  const page = pathname === "/products" ? <Products showAll /> : (
    <>
      <Hero />
      <About />
      <WhySustainable />
      <Services />
      <Products />
      <Contact />
    </>
  );

  return (
    <Theme theme={themes[defaultThemeSlug]}>
      <Navbar />
      <main style={{ paddingTop: 88 }}>
        {page}
        {pathname === "/products" ? <Contact /> : null}
      </main>
    </Theme>
  );
}

export default App;
