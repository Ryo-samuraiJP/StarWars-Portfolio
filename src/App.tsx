import "./styles/App.css";
import ShootingStarsBackground from "./components/ShootingStarsBackground";
import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import LoadingScreen from "./loadingScreen";
import { useTranslation } from "react-i18next";
import darkProfile from "./assets/images/profile-dark.webp";
import lightProfile from "./assets/images/profile-light.webp";
import { useTheme } from "./theme/ThemeProvider";

const loadSiteContent = () => import("./SiteContent");
const SiteContent = lazy(loadSiteContent);

const CONTENT_WARMUP_DELAY = 7600;
const INTRO_END_DELAY = 8500;

function App() {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [isContentMounted, setIsContentMounted] = useState(false);

  useEffect(() => {
    // Download and parse the main UI while the inexpensive intro is still shown.
    void loadSiteContent();

    // Mount it behind the intro so its first layout does not block the reveal.
    const warmupTimer = window.setTimeout(
      () => setIsContentMounted(true),
      CONTENT_WARMUP_DELAY
    );
    const introTimer = window.setTimeout(
      () => setIsIntroVisible(false),
      INTRO_END_DELAY
    );

    return () => {
      window.clearTimeout(warmupTimer);
      window.clearTimeout(introTimer);
    };
  }, []);

  useEffect(() => {
    const profileImage = new Image();
    profileImage.src = theme === "dark" ? darkProfile : lightProfile;
    void profileImage.decode().catch(() => undefined);
  }, [theme]);

  useEffect(() => {
    document.title = t("meta.title");
    document.documentElement.lang = i18n.resolvedLanguage ?? "en";

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = t("meta.description");
  }, [i18n.resolvedLanguage, t]);

  return (
    <>
      <ShootingStarsBackground />
      {isContentMounted && (
        <div
          className={`site-content-reveal ${
            isIntroVisible ? "site-content-reveal--waiting" : "site-content-reveal--ready"
          }`}
          aria-hidden={isIntroVisible}
        >
          <Suspense fallback={null}>
            <SiteContent />
          </Suspense>
        </div>
      )}
      <AnimatePresence>
        {isIntroVisible && (
          <motion.div
            key="intro"
            className="relative z-50"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <LoadingScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
