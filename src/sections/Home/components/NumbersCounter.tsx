import { NumbersCounterAnimation } from "./ui/numbers-counter-animation";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";

const NumbersCounter = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });

  return (
    <motion.div
      className="flex w-full justify-center px-6"
      initial={{ opacity: 0, y: isMobile ? 100 : 150 }}
      {...((isMobile && { whileInView: { opacity: 1, y: 0 } }) || {
        animate: { opacity: 1, y: 0 },
      })}
      transition={{ delay: isMobile ? 0 : 0.75, duration: 1.5 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-center gap-x-5 sm:gap-x-7">
        <div className="text-left text-5xl font-bold tracking-tighter sm:text-[3.2rem]">
          <NumbersCounterAnimation value={4} />+
        </div>
        <p className="max-w-44 text-left text-sm font-light leading-snug sm:text-base">
          {t("home.stats.softwareYears")}
        </p>
      </div>
    </motion.div>
  );
};

export default NumbersCounter;
