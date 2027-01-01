import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { whatsapp } from "@/data/contact";

const Hero = () => {
  const { t } = useLanguage();
  const sceneRef = useRef(null);
  const nameRef = useRef(null);
  const copyRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    let dispose;
    import("@/three/coderScene")
      .then(({ createCoderScene }) =>
        cancelled
          ? null
          : createCoderScene(sceneRef.current, {
              above: nameRef.current,
              below: copyRef.current,
            })
      )
      .then((cleanup) => {
        if (!cleanup) return;
        if (cancelled) return cleanup();
        dispose = cleanup;
        setStatus("ready");
      })
      .catch((error) => {
        console.error("3D scene unavailable, showing the still image", error);
        if (!cancelled) setStatus("failed");
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <section className="hero bg-wall" data-status={status}>
      <h1 ref={nameRef} className="wrap hero-name">
        <span>Aji Bayu </span>
        <span>Permadi</span>
      </h1>

      <div ref={sceneRef} role="img" aria-label={t("home.sceneLabel")} className="scene">
        {status === "failed" && <img src="/models/coder.webp" alt="" />}
      </div>

      <div ref={copyRef} className="wrap hero-copy">
        <p className="max-w-[24rem] text-lg font-medium leading-snug stage:max-w-[17rem] stage:text-xl stage:leading-snug">
          {t("home.subtitle")}
        </p>
        <div className="pointer-events-auto flex flex-wrap gap-3 stage:flex-col stage:text-center">
          <a href="#projects" className="btn bg-ink text-white hover:bg-rug">{t("home.viewProjects")}</a>
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn bg-lamp text-ink hover:bg-white">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
