import { experiences } from "../data/experienceData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto mt-25 w-full max-w-[900px] space-y-12 px-6 md:mt-40"
    >
      {/* Section Title */}
      <div className="space-y-3 text-center">
        <h2 className="text-2xl font-bold text-white xs:text-3xl md:text-4xl">
          WORK EXPERIENCE
        </h2>
        <div className="mx-auto h-1 max-w-44 bg-[#8245ec]" />
        <p className="text-[14px] font-bold text-gray-400 xs:text-base md:text-[17px] lg:text-lg">
          My work experience and roles in web development
        </p>
      </div>

      {/* Experience Cards */}
      <div className="grid grid-cols-1 gap-6 px-1 sm:gap-4 md:grid-cols-2">
        {experiences.map((item) => (
          <div
            key={item.id}
            className="space-y-3 rounded-2xl border border-white bg-gray-900 p-4 text-left backdrop-blur-md shadow-2xl transition-transform duration-300 hover:-translate-y-2 hover:shadow-purple-500/50 xs:p-6"
          >
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white xs:text-xl md:text-2xl">
                {item.role}
              </h3>
              <p className="text-sm font-semibold text-purple-400 xs:text-base">
                {item.company}
              </p>
              <p className="text-xs text-gray-400 xs:text-sm">
                {item.duration}
              </p>
            </div>
            <p className="text-xs leading-6 text-gray-400 xs:text-sm md:text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
