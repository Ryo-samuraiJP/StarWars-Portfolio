import { useTranslation } from "react-i18next";

const LoadingScreen = () => {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div
        className="intro-opening-text text-xl sm:text-4xl md:text-[2.75rem] lg:text-6xl xl:text-7xl 2xl:text-[5rem]
          text-center text-[var(--color-loading)] font-starwars__opening"
        style={{ willChange: "opacity" }}
      >
        <p>{t("loading.lineOne")}</p>
        <p className="text-left">{t("loading.lineTwo")}</p>
      </div>
      <div
        className="intro-logo absolute text-center -space-y-3 text-yellow-500 star-wars-font"
        style={{ willChange: "transform, opacity" }}
      >
        <p>{t("person.firstName")}</p>
        <p>{t("person.lastName")}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
