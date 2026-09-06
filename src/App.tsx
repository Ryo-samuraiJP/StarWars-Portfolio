import "./styles/App.css";
import ShootingStarsBackground from "./components/ShootingStarsBackground";
import { lazy, Suspense, useEffect, useState } from "react";
import LoadingScreen from "./loadingScreen";
import { useTranslation } from "react-i18next";
import darkProfile from "./assets/images/profile-dark.webp";
import lightProfile from "./assets/images/profile-light.webp";
import { useTheme } from "./theme/ThemeProvider";

const loadSiteContent = () => import("./SiteContent");
const SiteContent = lazy(loadSiteContent);

const INTRO_MIN_DURATION = 7000;
const INTRO_EXIT_DURATION = 400;

function App() {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [isIntroExiting, setIsIntroExiting] = useState(false);
  const [isContentMounted, setIsContentMounted] = useState(false);

  useEffect(() => {
    let isActive = true;
    let exitTimer = 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minimumDuration = prefersReducedMotion ? 0 : INTRO_MIN_DURATION;

    const minimumIntro = new Promise<void>((resolve) => {
      window.setTimeout(resolve, minimumDuration);
    });

    // Download the main UI during the intro, but never reveal an empty page on
    // a slow connection. Once both are ready, mount it behind the fading intro.
    void Promise.all([loadSiteContent(), minimumIntro]).then(() => {
      if (!isActive) return;

      setIsContentMounted(true);
      window.requestAnimationFrame(() => {
        if (!isActive) return;
        setIsIntroExiting(true);
        exitTimer = window.setTimeout(
          () => setIsIntroVisible(false),
          prefersReducedMotion ? 0 : INTRO_EXIT_DURATION
        );
      });
    });

    return () => {
      isActive = false;
      window.clearTimeout(exitTimer);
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
      {isIntroVisible && (
        <div
          className={`relative z-50 intro-screen${
            isIntroExiting ? " intro-screen--exiting" : ""
          }`}
        >
          <LoadingScreen />
        </div>
      )}
    </>
  );
}

export default App;
