import { skillsData } from "../../../data/skillsData";
import { Meteors } from "../../../components/ui/meteros";
import Spotlight, {
  SpotlightCard,
} from "../../../components/ui/spotlight-card";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";

const SkillProgressBar = () => {
  const { t } = useTranslation();
  const isLaptop = useMediaQuery({ query: "(min-width: 1024px)" });

  return (
    <div className="flex md:px-6 lg:px-0 xl:px-6">
      <Spotlight className="grid gap-6 lg:grid-cols-1 items-start group">
        {skillsData.map((category, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: !isLaptop ? (index % 2 === 0 ? -200 : 200) : 200,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{ delay: index * 0.25, duration: 1.5 }}
            viewport={{ once: true }}
          >
            <SpotlightCard key={category.id} className="w-full lg:w-[170%]">
              <div
                className="relative z-20 h-full rounded-[inherit] border-2 border-[var(--color-card-accent-50)] bg-gradient-to-br from-[var(--color-card-accent-80)] to-[var(--color-page-background)] p-4"
              >
                <div className="flex h-full flex-col items-center text-center">
                  <div className="mb-4 text-[1.125rem] font-semibold text-gray-200">
                    <p>{t(`skills.categories.${category.category}`)}</p>
                  </div>
                  <div className="grid w-full grid-cols-3 justify-center gap-3 sm:grid-cols-6">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.labelKey}
                        className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--color-card-accent-50)] bg-[var(--color-card-accent-fade)] p-2"
                        aria-label={t(`technologies.${skill.labelKey}`)}
                      >
                        <skill.icon size="2rem" color={skill.color} aria-hidden={true} />
                        <p className="text-xs text-gray-200 sm:text-sm">
                          {t(`technologies.${skill.labelKey}`)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <Meteors number={7} />
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </Spotlight>
    </div>
  );
};

export default SkillProgressBar;
