import { cn } from "@/lib/utils";
import { whatsapp } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";
import { useScrollProgress } from "@/lib/useScrollProgress";
import Heading from "@/components/Heading";

const PACKAGES = ["landing", "company", "custom"];
const FEATURED = "company";

const Services = () => {
  const { t } = useLanguage();
  const gridRef = useScrollProgress();

  return (
    <section id="services" data-bar="lamp" className="bg-lamp py-20 lg:py-28">
      <div className="wrap">
        <Heading>{t("services.heading")}</Heading>
        <p className="mt-5 max-w-[52ch] text-xl font-medium leading-relaxed">{t("services.subtitle")}</p>

        <div ref={gridRef} className="packages mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-3">
          {PACKAGES.map((key) => {
            const pkg = t(`services.packages.${key}`);
            const featured = key === FEATURED;
            return (
              <div
                key={key}
                className={cn(
                  "flex flex-col lg:px-8 lg:py-10",
                  featured
                    ? "-mx-5 bg-ink px-5 py-10 text-white sm:mx-0 sm:rounded-lg sm:px-8"
                    : "first:lg:pl-0 last:lg:pr-0"
                )}
              >
                <h3 className="flex flex-wrap items-baseline justify-between gap-x-4 text-xl font-bold">
                  {pkg.name}
                  {featured && <span className="text-base font-semibold text-lamp">{t("services.badge")}</span>}
                </h3>
                <p className="mt-3 text-4xl font-bold tracking-[-0.035em]">{pkg.price}</p>
                <p className="mt-3 leading-relaxed lg:min-h-[3.5rem]">{pkg.desc}</p>
                <ul className="mb-8 mt-6 space-y-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href={whatsapp(t("services.waMessage", { name: pkg.name }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "btn mt-auto self-start",
                    featured ? "bg-lamp text-ink hover:bg-white" : "bg-ink text-white hover:bg-rug"
                  )}
                >
                  {pkg.button}
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid items-end gap-6 lg:mt-20 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="text-3xl font-bold tracking-[-0.03em] lg:text-4xl">{t("addon.heading")}</h3>
            <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{t("addon.desc")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="text-xl font-bold">{t("addon.price")}</p>
            <a
              href={whatsapp(t("addon.waMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-ink text-white hover:bg-rug"
            >
              {t("addon.button")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
