import { useEffect, useRef, useState } from "react";

const CLOSE_MS = 220; // matches the closing transitions of .project-dialog and .drawer

/** Opens a <dialog> as a modal on mount, locks page scroll, and delays onClose until it has animated out. */
export const useModal = (onClose) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    const opener = document.activeElement;
    // Keep the page from shifting sideways when its scrollbar goes away.
    const scrollbar = `${window.innerWidth - root.clientWidth}px`;
    root.style.setProperty("--scrollbar", scrollbar);
    root.style.paddingRight = scrollbar;
    root.style.overflow = "hidden";
    dialog.showModal();
    dialog.getBoundingClientRect(); // commit the hidden state so the opening transition runs
    setShown(true);
    return () => {
      dialog.close();
      root.style.removeProperty("--scrollbar");
      root.style.paddingRight = "";
      root.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const close = () => {
    setShown(false);
    setTimeout(onClose, CLOSE_MS);
  };

  const dialogProps = {
    ref,
    "data-shown": shown,
    onCancel: (e) => {
      e.preventDefault();
      close();
    },
    onClick: (e) => e.target === ref.current && close(),
  };

  return { close, dialogProps };
};
