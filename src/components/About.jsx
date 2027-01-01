import photo from "@/assets/image/foto.webp";
import { useLanguage } from "@/context/LanguageContext";
import { useScrollProgress } from "@/lib/useScrollProgress";
import Heading from "@/components/Heading";

const STACK = ["Laravel", "Golang", "Node.js", "Python", "React", "Next.js", "Vue", "Tailwind CSS", "MySQL", "Linux", "OpenAI", "LangChain"];

const About = () => {
  const { t } = useLanguage();
  const leadRef = useScrollProgress();
  const photoRef = useScrollProgress();
  const words = t("about.lead").split(" ");

  return (
    // bg-wall matches the photo's own backdrop, so the portrait has no visible edge.
    <section id="about" data-bar="wall" className="overflow-hidden bg-wall">
      <div className="wrap grid items-end gap-x-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
        <div className="relative z-10 pt-20 lg:py-28">
          <Heading>{t("about.heading")}</Heading>
          <p ref={leadRef} className="mt-8 max-w-[24ch] text-[clamp(1.5rem,1.1rem+1.5vw,2.25rem)] font-semibold leading-[1.25] tracking-[-0.02em]">
            {words.map((word, i) => (
              <span key={i} className="lit" style={{ "--at": i / words.length }}>{word} </span>
            ))}
          </p>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed">{STACK.join(", ")}.</p>
          <p className="mt-4 text-lg font-bold">{t("about.body")}</p>
          <a href="/document/cv.pdf" download className="btn mt-8 bg-ink text-white hover:bg-rug">
            {t("about.downloadCv")}
          </a>
        </div>
        <div ref={photoRef}>
          <img
            src={photo}
            alt={t("about.photoAlt")}
            width="1080"
            height="1080"
            loading="lazy"
            className="portrait mx-auto h-auto w-full max-w-xl lg:w-[118%] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
