import { useEffect, useRef, useState } from "react";

type LazyDriveVideoProps = {
  src: string;
  title: string;
  allow?: string;
  className?: string;
};

/** Defers the third-party Drive iframe until the visitor approaches the demo. */
export default function LazyDriveVideo({
  src,
  title,
  allow = "autoplay; fullscreen",
  className = "w-full h-full border-0",
}: LazyDriveVideoProps) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={host} className="absolute inset-0" aria-label={title}>
      {ready ? (
        <iframe
          src={src}
          title={title}
          allow={allow}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className={className}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-slate-950 px-6 text-center text-sm text-slate-300">
          <span>La demostración se cargará al acercarte a esta sección.</span>
        </div>
      )}
    </div>
  );
}
