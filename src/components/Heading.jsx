import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Section heading whose words rise into place the first time it is scrolled into view. */
const Heading = ({ children, className }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={ref} className={cn("heading", className)} data-shown={shown}>
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span className="heading-word">
            <span style={{ transitionDelay: `${i * 70}ms` }}>{word}</span>
          </span>{" "}
        </span>
      ))}
    </h2>
  );
};

export default Heading;
