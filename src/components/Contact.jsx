import { EMAIL, SOCIALS, whatsapp } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";
import Heading from "@/components/Heading";

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" data-bar="ink" className="bg-ink pt-20 text-white lg:pt-28">
      <div className="wrap">
        <Heading className="heading-xl max-w-[12ch]">{t("cta.heading")}</Heading>
        <p className="mt-6 max-w-[52ch] text-xl leading-relaxed">{t("cta.subtitle")}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn bg-lamp text-ink hover:bg-white">
            {t("cta.button")}
          </a>
          <a href={`mailto:${EMAIL}`} className="link text-xl font-semibold">{EMAIL}</a>
        </div>
        <footer className="mt-24 flex flex-wrap justify-between gap-x-10 gap-y-4 pb-10">
          <p>{t("footer", { year: new Date().getFullYear() })}</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {SOCIALS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="link">{label}</a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
