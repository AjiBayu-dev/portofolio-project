import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/lib/useModal";

const MobileMenu = ({ links, onClose }) => {
  const { t } = useLanguage();
  const { close, dialogProps } = useModal(onClose);

  // The full nav takes over at Tailwind's md breakpoint.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && onClose();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [onClose]);

  return (
    <dialog {...dialogProps} id="menu" className="drawer" aria-label={t("nav.menu")}>
      <div className="flex min-h-full flex-col px-5 pb-8 sm:px-8">
        <div className="flex h-16 shrink-0 items-center justify-between font-semibold">
          <span>{t("nav.menu")}</span>
          <button
            type="button"
            onClick={close}
            aria-label={t("nav.close")}
            className="-mr-3 grid h-11 w-11 place-items-center rounded-full transition-colors duration-150 hover:bg-lamp"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" />
            </svg>
          </button>
        </div>
        <nav aria-label={t("nav.menu")}>
          <ul className="mt-4 text-3xl font-bold tracking-tight">
            {links.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="link block py-2.5" onClick={close}>
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </dialog>
  );
};

export default MobileMenu;
