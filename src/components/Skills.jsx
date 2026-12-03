import SkillCategory from "./skills/SkillCategory";
import { skillCategories } from "../data/skillsData";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full overflow-x-clip bg-custom-multi-gradient pt-24 pb-36 md:pt-36 md:pb-44 clip-path-custom"
    >
      <div className="mx-auto w-full max-w-[900px] space-y-12 px-6 text-center">
        {/* Section Title */}
        <div className="space-y-3 text-center">
          <h2 className="text-2xl font-bold text-white xs:text-3xl md:text-4xl">
            Technical Skills &amp; Technologies
          </h2>
          <div className="mx-auto h-1 max-w-36 rounded-full bg-[#8245ec]" />
          <p className="text-[14px] font-medium text-gray-400 xs:text-base md:text-[17px] lg:text-lg">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
