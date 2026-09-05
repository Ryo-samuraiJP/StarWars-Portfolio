import { useState } from "react";
import { filterProjects } from "../../../data/projectsData";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface ProjectCardsProps {
  genre: string;
}

const ProjectCards = ({ genre }: ProjectCardsProps) => {
  const { t } = useTranslation();
  const filteredProjects = filterProjects(genre);

  // Check if the image is loaded and in view
  const [isLoaded, setIsLoaded] = useState(false);
  const [inViewStates, setInViewStates] = useState<boolean[]>(
    // Initialize the array with false values for each project
    new Array(filteredProjects.length).fill(false)
  );

  // Masks for the image to show/hide
  const hiddenMask = `repeating-linear-gradient(to right, var(--color-mask-clear) 0px, var(--color-mask-clear) 30px, var(--color-mask-solid) 30px, var(--color-mask-solid) 30px)`;
  const visibleMask = `repeating-linear-gradient(to right, var(--color-mask-clear) 0px, var(--color-mask-clear) 0px, var(--color-mask-solid) 0px, var(--color-mask-solid) 30px)`;

  const handleViewportEnter = (index: number) => {
    setInViewStates((prev) => {
      const newStates = [...prev];
      newStates[index] = true;
      return newStates;
    });
  };

  return (
    <div className="sm:grid sm:grid-cols-2 sm:gap-x-3 lg:gap-x-0">
      {filteredProjects.map((project, index) => (
        <div key={project.id} className="flex flex-col my-6">
          <motion.div
            className="h-[30rem] sm:h-[29rem] md:h-[30rem] lg:h-[33rem] sm:mx-1 lg:mx-5 xl:mx-12 px-6 sm:px-7 md:px-8.5 lg:px-12 
              relative z-10 flex flex-col items-start justify-center overflow-hidden rounded-3xl border border-[var(--color-project-border)]
              bg-[var(--color-project-surface)] shadow-[0_16px_48px_var(--color-project-shadow)] backdrop-blur-md
              transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--color-project-border-hover)] hover:bg-[var(--color-project-surface-hover)]"
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-10 top-0 h-px bg-[var(--color-project-accent)]"
            />
            {/* Mast image animation */}
            <motion.div
              className="-mt-6 overflow-hidden rounded-xl border border-[var(--color-project-image-border)] md:-mt-4"
              initial={false}
              animate={
                isLoaded && inViewStates[index]
                  ? { WebkitMaskImage: visibleMask, maskImage: visibleMask } // Show the image with a mask
                  : { WebkitMaskImage: hiddenMask, maskImage: hiddenMask } // Hide the image with a mask
              }
              transition={{ delay: 0.5, duration: 1 }}
              onViewportEnter={() => handleViewportEnter(index)} // Set the state to true when the image is in view to show the image
            >
              <img
                src={project.image}
                alt={t("projects.imageAlt", { project: t(`projects.items.${project.id}.title`) })}
                className="object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                onLoad={() => setIsLoaded(true)} // Set the state to true when the image is loaded to show the image
              />
            </motion.div>
            <div className="text-xl lg:text-2xl font-semibold text-left mt-2 lg:mt-4">
              {t(`projects.items.${project.id}.title`)}
            </div>
            <p className="text-base font-light text-left">{t(`projects.items.${project.id}.description`)}</p>
            <div className="grid grid-cols-2 lg:flex lg:flex-row gap-2 sm:gap-2.5 md:gap-3 pr-3 md:pr-0 my-5 text-sm">
              {project.links.map((link, index) => (
                <button
                  key={index}
                  className="relative z-10 flex cursor-pointer items-center justify-center gap-x-2 rounded-full border border-[var(--color-project-control-border)] bg-[var(--color-project-control-background)] py-1 sm:px-4 md:px-3 lg:px-4
                    transition-colors duration-200 hover:border-[var(--color-project-accent)] hover:bg-[var(--color-project-accent-soft)]"
                  onClick={() => window.open(link.url, "_blank")}
                >
                  <link.icon className="text-[1.2rem]" />
                  <span>{t(`projects.actions.${link.action}`)}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-x-3 mt-2 text-sm lg:text-base">
              <p className="font-semibold text-left">{t("projects.techUsed")}</p>
              {/* // Display the tech icons in a scrollbarX if more than 6 icons */}
              {project.tech_used.length > 6 ? (
                <div
                  className={`flex flex-row gap-x-2 md:gap-x-2.5 lg:gap-x-3 overflow-hidden xl:overflow-visible
                  w-[65%] sm:w-[63%] md:w-[70%] lg:w-[73%] xl:w-[77%] overflow-x-scroll scrollbarX ${
                    // Hide the scrollbarX if less than 8 icons
                    project.tech_used.length < 8
                      ? "lg:overflow-visible lg:-mb-1.5 xl:-mb-0"
                      : ""
                  }`}
                >
                  {project.tech_used.map((tech, index) => (
                    <div key={index} className="relative group">
                      <tech.icon className="text-xl cursor-pointer mb-1.5 xl:mb-0" />
                      <div
                        className="absolute left-1/2 top-full z-20 mt-2 w-max -translate-x-1/2 scale-95 rounded-md border border-[var(--color-tooltip-border)] bg-[var(--color-tooltip-background)] px-2 py-1 text-[var(--color-tooltip-text)] opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
                      >
                        {t(`technologies.${tech.labelKey}`)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-row gap-x-2 md:gap-x-2.5 lg:gap-x-3">
                  {project.tech_used.map((tech, index) => (
                    <div key={index} className="relative group">
                      <tech.icon className="text-xl cursor-pointer" />
                      <div
                        className="absolute left-1/2 top-full z-20 mt-2 w-max -translate-x-1/2 scale-95 rounded-md border border-[var(--color-tooltip-border)] bg-[var(--color-tooltip-background)] px-2 py-1 text-[var(--color-tooltip-text)] opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
                      >
                        {t(`technologies.${tech.labelKey}`)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};

export default ProjectCards;
