import { useEffect, useRef } from "react";

const clamp = (x) => Math.min(Math.max(x, 0), 1);

/**
 * Writes how far an element has come into view to its `--p` CSS variable: 0 when it appears
 * at the bottom of the window, 1 once its middle is at mid-window.
 * Without motion the variable is never set, so the CSS fallbacks show the resting state.
 */
export const useScrollProgress = (onChange) => {
  const ref = useRef(null);
  const callback = useRef(onChange);
  callback.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - top) / (vh / 2 + height / 2));
      el.style.setProperty("--p", p.toFixed(4));
      callback.current?.(p, el);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return ref;
};
