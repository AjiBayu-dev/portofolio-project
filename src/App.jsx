import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

const App = () => {
  const { t } = useLanguage();

  // The browser looks for the hash target before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a
        href="#projects"
        className="fixed left-4 top-4 z-50 -translate-y-24 bg-ink px-4 py-3 font-semibold text-white focus:translate-y-0"
      >
        {t("nav.skip")}
      </a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Services />
        <Contact />
      </main>
    </>
  );
};

export default App;
