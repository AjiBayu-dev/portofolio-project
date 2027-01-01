import { useState } from "react";
import projects from "@/data/projects.json";
import { useLanguage } from "@/context/LanguageContext";
import Heading from "@/components/Heading";
import ProjectDialog, { ProjectLinks } from "@/components/ProjectDialog";

// Projects with a `color` are featured; it continues the left edge of their picture.
const featured = projects.filter((p) => p.color);
const others = projects.filter((p) => !p.color);

const Projects = () => {
  const { t } = useLanguage();
  // A link such as /#project-4 opens that project straight away.
  const [openId, setOpenId] = useState(() => window.location.hash.match(/^#project-(\d+)$/)?.[1]);
  const open = projects.find((p) => p.id === openId);

  return (
    <section id="projects" data-bar="paper" className="bg-paper py-20 lg:py-28">
      <div className="wrap">
        <Heading>{t("projects.heading")}</Heading>

        <div className="mt-10 space-y-5 lg:mt-14 lg:space-y-8">
          {featured.map((project) => {
            const text = t(`projectsData.${project.id}`);
            return (
              <article key={project.id} id={`project-${project.id}`} className="feature" style={{ background: project.color }}>
                <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:p-12">
                  <div>
                    <h3 className="text-[clamp(2.25rem,1.5rem+2.6vw,4rem)] font-bold leading-none tracking-[-0.04em]">{text.title}</h3>
                    <p className="mt-5 max-w-[32ch] text-xl font-medium leading-snug">{text.summary}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                    <ProjectLinks link={project.link} />
                    <button type="button" onClick={() => setOpenId(project.id)} className="link link-on py-2 font-bold">
                      {t("projects.more")}
                    </button>
                  </div>
                </div>
                <img src={project.image} alt="" width="720" height="600" loading="lazy" />
              </article>
            );
          })}
        </div>

        <h3 className="mt-20 text-3xl font-bold tracking-[-0.03em] lg:mt-28 lg:text-4xl">{t("projects.others")}</h3>
        <ul className="mt-6 lg:mt-8">
          {others.map((project) => (
            <li key={project.id} id={`project-${project.id}`} className="scroll-mt-20">
              <button
                type="button"
                onClick={() => setOpenId(project.id)}
                className="-mx-4 grid w-[calc(100%+2rem)] gap-x-12 gap-y-1 rounded-lg px-4 py-4 text-left transition-colors duration-150 hover:bg-lamp lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-baseline"
              >
                <span className="text-2xl font-bold leading-tight tracking-[-0.025em]">{t(`projectsData.${project.id}.title`)}</span>
                <span className="leading-relaxed">{t(`projectsData.${project.id}.summary`)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open && <ProjectDialog project={open} onClose={() => setOpenId(null)} />}
    </section>
  );
};

export default Projects;
