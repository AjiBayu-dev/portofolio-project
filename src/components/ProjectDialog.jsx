import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/lib/useModal";

export const ProjectLinks = ({ link }) => {
  const { t } = useLanguage();
  return (
    <>
      {link.publication && (
        <a href={link.publication} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:bg-rug">
          {t("projects.liveDemo")}
        </a>
      )}
      {link.github && (
        <a href={link.github} target="_blank" rel="noopener noreferrer" className="link link-on font-bold">
          {t("projects.viewCode")}
        </a>
      )}
    </>
  );
};

const ProjectDialog = ({ project, onClose }) => {
  const { t } = useLanguage();
  const { close, dialogProps } = useModal(onClose);
  const text = t(`projectsData.${project.id}`);

  return (
    <dialog {...dialogProps} className="project-dialog" aria-labelledby="project-title">
      <div className="sticky top-0 z-10 flex h-0 justify-end">
        <button
          type="button"
          onClick={close}
          aria-label={t("projects.close")}
          className="m-3 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ink transition-colors duration-150 hover:bg-lamp"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l12 12M15 3L3 15" />
          </svg>
        </button>
      </div>
      <div className="p-6 sm:p-10 md:pt-16">
        <div className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <img src={project.image} alt="" width="720" height="600" className="aspect-[6/5] w-full rounded-lg object-cover md:order-last" />
          <div>
            <h3 id="project-title" className="text-4xl font-bold leading-none tracking-[-0.035em] lg:text-5xl">{text.title}</h3>
            <p className="mt-4 max-w-[36ch] text-xl font-medium leading-snug">{text.summary}</p>
            <p className="mt-4">{project.techStack.join(", ")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ProjectLinks link={project.link} />
            </div>
          </div>
        </div>
        <dl className="mt-8 grid gap-x-8 gap-y-5 text-[0.9375rem] leading-relaxed md:grid-cols-3">
          {["challenge", "solution", "result"].map((key) => (
            <div key={key}>
              <dt className="font-bold">{t(`projects.${key}`)}</dt>
              <dd className="mt-1">{text[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  );
};

export default ProjectDialog;
