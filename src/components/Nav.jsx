import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      style={{ paddingRight: "var(--scrollbar, 0px)" }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-200",
        { ink: "bg-ink text-white", wall: "bg-wall", paper: "bg-paper", lamp: "bg-lamp", clear: open && "bg-wall" }[bar]
      )}
    >
      <nav className="wrap flex h-16 items-center justify-between font-semibold">
        <button
          type="button"
          className="-ml-3 px-3 py-2 md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {t("nav.menu")}
        </button>
        <ul
          id="menu"
          className={cn(
            "absolute inset-x-0 top-16 flex-col bg-inherit px-5 pb-6 text-3xl font-bold tracking-tight md:static md:flex md:flex-row md:gap-8 md:p-0 md:text-base md:font-semibold md:tracking-normal",
            open ? "flex" : "hidden"
          )}
        >
          {LINKS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="link block py-2" onClick={() => setOpen(false)}>
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
      </nav>
    </header>
  );
};

export default Nav;
