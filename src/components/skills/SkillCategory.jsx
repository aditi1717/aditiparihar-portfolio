import { useEffect, useRef, useState } from "react";
import SkillCard from "./SkillCard";

export default function SkillCategory({ category, index }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const gridColsClass = category.fullWidthOnDesktop
    ? "grid-cols-2 sm:grid-cols-3"
    : "grid-cols-2";

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: `${Math.min(index % 4, 3) * 60}ms` }}
      className={`min-w-0 rounded-2xl border border-white/15 bg-gray-900/90 p-4 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.2)] transition-all duration-500 ease-out hover:border-[#8245ec]/50 hover:shadow-[0_0_24px_2px_rgba(130,69,236,0.3)] xs:p-5 sm:p-6 ${
        category.fullWidthOnDesktop ? "md:col-span-2" : ""
      } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
    >
      <div className="mb-4 flex items-center gap-2.5 border-b border-white/10 pb-3">
        <span
          className="h-5 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#8245ec] to-pink-500"
          aria-hidden="true"
        />
        <h3 className="text-left text-base font-bold tracking-tight text-white xs:text-lg sm:text-xl">
          {category.title}
        </h3>
      </div>

      <div className={`grid ${gridColsClass} gap-2 xs:gap-2.5 sm:gap-3`}>
        {category.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </article>
  );
}
