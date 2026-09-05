import { useMediaQuery } from "react-responsive";
import { AnimatePresence, motion } from "framer-motion";
import darkProfile from "./../../../assets/images/profile-dark.webp";
import lightProfile from "./../../../assets/images/profile-light.webp";
import { useTranslation } from "react-i18next";
import { Theme, useTheme } from "../../../theme/ThemeProvider";

const profileImages: Record<Theme, string> = {
  dark: darkProfile,
  light: lightProfile,
};

const ProfileEffect = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });

  return (
    <motion.div
        role="img"
        aria-label={t("home.profileImageAlt")}
        className="relative overflow-hidden shadow-[inset_0_0_0_9px_var(--color-profile-inset)]
          w-[12.5rem] h-[18.75rem] sm:w-[12rem] sm:h-[18rem] md:w-[15.625rem] md:h-[21.875rem] lg:w-[18.75rem] lg:h-[27.5rem] animate-profile-effect"
        initial={{
          opacity: 0,
          scale: 0,
          y: isMobile ? -150 : 0,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{ delay: isMobile ? 0 : 0.25, duration: 1.5 }}
        viewport={{ once: true }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={theme}
            className="absolute inset-0 rounded-[inherit] bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${profileImages[theme]})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
          />
        </AnimatePresence>
    </motion.div>
  );
};

export default ProfileEffect;
