import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../constants/Constants";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModel = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModel = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="mx-auto mt-25 w-full max-w-[900px] space-y-12 px-6 md:mt-40"
    >
      {/* section title */}
      <div className="space-y-3 text-center">
        <h1 className="text-2xl font-bold text-white xs:text-3xl md:text-4xl">
          {"Projects".toUpperCase()}
        </h1>
        <div className="mx-auto h-1 max-w-44 bg-purple-500"></div>
        <p className="text-[14px] font-bold text-gray-400 xs:text-base md:text-[17px] lg:text-lg">
          A showcase of web applications and e-commerce platforms I have worked
          on
        </p>
      </div>

      {/* projects container */}
      <div className="grid place-items-center gap-6 px-1 xs:grid-cols-2 sm:gap-4 md:grid-cols-3">
        {projects.map((project) => {
          return (
            <div
              key={project.id}
              className="flex h-full w-full max-w-[350px] cursor-pointer flex-col justify-between space-y-6 rounded-2xl border border-white bg-gray-900 px-3 py-4 text-left shadow-2xl transition-transform duration-300 hover:-translate-y-2 hover:shadow-purple-500/50 md:max-w-[260px] md:px-4 md:py-6"
              onClick={() => handleOpenModel(project)}
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={project.image}
                  alt={`${project.title} image`}
                  className="aspect-video w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-white md:text-xl">
                      {project.title}
                    </h3>
                    {project.webapp && (
                      <a
                        href={project.webapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} live website`}
                        title="Open live project"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-500/40 bg-[#251F38] text-purple-300 transition-all duration-200 hover:scale-110 hover:border-[#8245ec] hover:bg-[#8245ec] hover:text-white"
                      >
                        <FiArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="line-clamp-3 text-sm leading-6 text-gray-400">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => {
                    return (
                      <span
                        key={index}
                        className="inline-block rounded-full bg-[#251F38] px-3 py-1.5 text-xs font-semibold text-purple-500"
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* modal container */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 text-center"
          onClick={handleCloseModel}
        >
          <div
            className="mx-auto flex max-h-[90vh] w-full max-w-[900px] flex-col rounded-2xl border border-white/20 bg-gray-900 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                className="cursor-pointer text-3xl font-bold text-white hover:text-purple-500"
                onClick={handleCloseModel}
              >
                &times;
              </button>
            </div>
            <div className="flex flex-1 flex-col gap-5 overflow-y-auto">
              <div>
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} image`}
                  className="mx-auto max-h-[320px] w-full rounded-2xl object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4">
                <h3 className="text-xl font-bold text-white xs:text-2xl md:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="text-sm leading-7 text-gray-400 lg:text-base">
                  {selectedProject.description}
                </p>
                {selectedProject.highlights?.length > 0 && (
                  <ul className="mx-auto list-disc space-y-1 text-left text-sm text-gray-300 lg:text-base">
                    {selectedProject.highlights.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedProject.tags.map((tag, index) => {
                    return (
                      <span
                        key={index}
                        className="inline-block rounded-full bg-[#251F38] px-3 py-1 text-xs font-semibold text-purple-500 sm:text-sm"
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
                <div className="flex justify-center gap-4 pt-2 sm:gap-8">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-2xl bg-gray-800 px-3 py-2 text-sm font-semibold text-gray-400 hover:bg-purple-800 xs:text-base sm:text-xl"
                    >
                      View Code
                    </a>
                  )}
                  {selectedProject.webapp && (
                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 max-w-xs items-center justify-center gap-2 rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-800 xs:text-base sm:text-xl"
                    >
                      View Live
                      <FiArrowUpRight className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
