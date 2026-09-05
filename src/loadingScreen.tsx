import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const LoadingScreen = () => {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <motion.div
        className="text-xl sm:text-4xl md:text-[2.75rem] lg:text-6xl xl:text-7xl 2xl:text-[5rem]
          text-center text-[var(--color-loading)] font-starwars__opening"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 2, duration: 1.5 }}
        style={{ willChange: "opacity" }}
      >
        <p>{t("loading.lineOne")}</p>
        <p className="text-left">{t("loading.lineTwo")}</p>
      </motion.div>
      <motion.div
        className="absolute text-center -space-y-3 text-yellow-500 star-wars-font"
        initial={{
          opacity: 0,
          scale: 14,
        }}
        animate={{
          opacity: 1,
          scale: 0,
        }}
        transition={{ delay: 3, duration: 5.5 }}
        style={{ willChange: "transform, opacity" }}
      >
        <p>{t("person.firstName")}</p>
        <p>{t("person.lastName")}</p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
