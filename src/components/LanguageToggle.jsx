import { useLanguage } from "@/context/LanguageContext";

const LanguageToggle = () => {
  const { t, language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={language === "id"}
      aria-label={t("nav.language")}
      onClick={toggleLanguage}
      className="toggle"
    >
      <span aria-hidden="true">EN</span>
      <span aria-hidden="true">ID</span>
    </button>
  );
};

export default LanguageToggle;
