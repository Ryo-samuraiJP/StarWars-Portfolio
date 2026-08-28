import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";

const DownloadButton = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });

  return (
    <motion.a
      href="https://drive.google.com/file/d/1HXfVknJQvDJGQAkP5Gy-HNFt0V75z4yo/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      download="Ryoichi_(Rio)_Homma__Resume_2025.pdf"
      aria-label={t("home.downloadResume")}
      className="group relative flex h-[3.125rem] w-[13.125rem] cursor-pointer items-center overflow-hidden rounded-full border border-[var(--color-resume-border)] bg-[var(--color-resume-background)] pl-5 pr-14 text-left font-semibold text-slate-100 shadow-none transition-colors hover:border-[var(--color-navigation-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      initial={{
        opacity: 0,
        y: 100,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{ delay: isMobile ? 0 : 0.5, duration: 1.5 }}
      viewport={{ once: true }}
    >
      <span className="relative z-10 whitespace-nowrap text-[0.8rem] leading-none tracking-[-0.01em] transition-opacity duration-300 group-hover:opacity-0 sm:text-[0.84rem]">
        {t("home.downloadResume")}
      </span>
      <span className="absolute inset-y-0 right-0 flex w-11 items-center justify-center border-l border-[var(--color-resume-border)] bg-[var(--color-resume-accent)] transition-[width,border-color] duration-300 ease-out group-hover:w-full group-hover:border-transparent">
        <FiDownload className="text-xl text-[var(--color-navigation-accent)]" aria-hidden="true" />
      </span>
    </motion.a>
  );
};

export default DownloadButton;
