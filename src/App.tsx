import "./styles/App.css";
import ShootingStarsBackground from "./components/ShootingStarsBackground";
import { lazy, Suspense, useEffect, useState } from "react";
import LoadingScreen from "./loadingScreen";
import { useTranslation } from "react-i18next";

const SiteContent = lazy(() => import("./SiteContent"));

function App() {
  const { t, i18n } = useTranslation();
  // Set that the loading screen is initially visible
  const [isLoading, setIsLoading] = useState(true);

  // Set that the loading screen is visible before the main content is displayed
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 8500);
    return () => clearTimeout(timer);
  }, []);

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
      {isLoading ? (
        <div className="relative z-10">
          <LoadingScreen />
        </div>
      ) : (
        <Suspense fallback={null}>
          <SiteContent />
        </Suspense>
      )}
    </>
  );
}

export default App;
