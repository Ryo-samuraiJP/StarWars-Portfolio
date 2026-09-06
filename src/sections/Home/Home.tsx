import Typewriter from "typewriter-effect";
import DownloadButton from "./components/DownloadButton";
import ProfileEffect from "./components/ProfileEffect";
import SocialIcons from "../../components/SocialIcons";
import NumbersCounter from "./components/NumbersCounter";
import { FaLocationDot } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t, i18n } = useTranslation();

  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center"
    >
      <div className="home-content-enter flex w-[90%] flex-col items-center justify-center sm:flex-row">
        <div className="flex mt-16 sm:mt-0 md:mt-24 lg:mt-20 justify-center sm:order-2 2xl:mr-5">
          <ProfileEffect />
        </div>
        <div className="flex-1 p-4 mt-16">
          <div className="space-y-3 sm:space-y-4 sm:mr-9 md:-mr-36 lg:-mr-28 xl:-mr-36">
            <div
              className="flex flex-col sm:flex-row font-medium font-serif -mx-5 sm:-mx-14 md:-mx-0 -mt-14 sm:-mt-5 lg:mt-0 -mb-3 md:mb-0
                text-lg sm:text-2xl md:text-3xl justify-center sm:justify-start text-gray-200 items-center"
            >
              <div className="flex whitespace-nowrap sm:ml-7 md:ml-0">
                <span>{t("home.greeting")}&nbsp;</span>
                <span className="text-shadow-neon font-bold text-white">
                  {t("person.displayName")}
                </span>
              </div>
              <div className="flex items-center whitespace-nowrap sm:ml-2">
                <span>{t("home.locationPrefix")}&nbsp;</span>
                <FaLocationDot className="shrink-0 text-[var(--color-navigation-accent)] sm:text-lg md:text-2xl" />
              </div>
            </div>
            <div
              className="relative z-20 flex flex-row justify-center overflow-visible whitespace-nowrap sm:justify-start -mx-16 sm:-mx-20 md:-mx-0 sm:-ml-7 md:-ml-0
                text-2xl sm:text-3xl md:text-[2.5rem] lg:text-[2.75rem] xl:text-[3.5rem] text-white text-shadow-neon star-wars-font"
            >
              <Typewriter
                key={i18n.resolvedLanguage}
                options={{
                  strings: t("home.roles", { returnObjects: true }) as string[],
                  delay: 50,
                  deleteSpeed: 30,
                  loop: true,
                  autoStart: true,
                }}
              />
            </div>
            <p
              className="-mx-7 md:mx-0 md:w-[70%] lg:w-[75%] 2xl:w-[70%] md:py-3 lg:py-4
                text-center text-sm sm:text-base sm:text-left font-thin"
            >
              {t("home.summary")}
            </p>
            <div
              className="flex flex-col sm:flex-row items-center gap-10 sm:gap-[19rem] md:gap-[4.5rem] lg:gap-12
              pt-4 md:pt-0 sm:-mx-3 lg:-mx-0"
            >
              <DownloadButton />
              <div className="-mx-24 sm:-mx-72 md:-mx-12 lg:mx-0 justify-start">
                <SocialIcons />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full items-center justify-center pb-24 pt-12">
        <NumbersCounter />
      </div>
    </section>
  );
};

export default Home;
