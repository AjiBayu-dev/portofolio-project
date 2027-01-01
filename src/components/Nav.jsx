import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import MobileMenu from "@/components/MobileMenu";

const LINKS = ["projects", "about", "experience", "services", "contact"];
const BAR = 64;

/** Colour of the section under the bar, from its data-bar attribute. */
const barColor = () => {
  const sections = [...document.querySelectorAll("[data-bar]")];
  const current = sections.filter((el) => el.getBoundingClientRect().top <= BAR / 2).pop();
  return current?.dataset.bar ?? "clear";
};

const Nav = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState("clear");

  useEffect(() => {
    const update = () => setBar(barColor());
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header
      style={{ paddingRight: "var(--scrollbar, 0px)" }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-200",
        { ink: "bg-ink text-white", wall: "bg-wall", paper: "bg-paper", lamp: "bg-lamp" }[bar]
      )}
    >
      <nav className="wrap flex h-16 items-center justify-between font-semibold">
        <button
          type="button"
          className="-ml-3 px-3 py-2 md:hidden"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          {t("nav.menu")}
        </button>
        <ul className="hidden gap-8 md:flex">
          {LINKS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="link block py-2">
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
      </nav>
      {open && <MobileMenu links={LINKS} onClose={closeMenu} />}
    </header>
  );
};

export default Nav;
