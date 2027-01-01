import { experience } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";
import { useScrollProgress } from "@/lib/useScrollProgress";
import Heading from "@/components/Heading";

const Experience = () => {
  const { t, language } = useLanguage();
  // A line runs down the list with the scroll; each job lights up when the line reaches it.
  const listRef = useScrollProgress((_, list) => {
    const mark = window.innerHeight * 0.68;
    list.style.setProperty("--line", `${Math.max(0, mark - list.getBoundingClientRect().top)}px`);
    for (const row of list.children) {
      row.dataset.reached = row.getBoundingClientRect().top + 24 < mark;
    }
  });
  const format = (value) =>
    new Intl.DateTimeFormat(language, { month: "short", year: "numeric" }).format(
      new Date(`${value}-15T00:00:00`)
    );

  return (
    <section id="experience" data-bar="paper" className="bg-paper py-20 lg:py-28">
      <div className="wrap">
        <Heading>{t("experience.heading")}</Heading>
        <ol ref={listRef} className="timeline mt-10 lg:mt-16">
          {experience.map((job) => (
            <li key={job.start} className="grid gap-x-12 gap-y-1 pb-12 pl-9 last:pb-0 lg:grid-cols-[13rem_minmax(0,1fr)] lg:pl-14">
              <p className="tabular-nums lg:pt-2">
                {format(job.start)} – {job.end ? format(job.end) : t("experience.now")}
              </p>
              <div>
                <h3 className="text-2xl font-bold leading-tight tracking-[-0.025em] lg:text-4xl">{t(`experience.roles.${job.role}`)}</h3>
                <p className="mt-2 text-lg">
                  {job.company}
                  {job.site && `, ${t("experience.onSite")} ${job.site}`}
                </p>
                {job.note && <p className="mt-3 max-w-[60ch] leading-relaxed text-ink/80">{t(`experience.notes.${job.note}`)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
