import { NumbersCounterAnimation } from "./ui/numbers-counter-animation";
import { useTranslation } from "react-i18next";

const NumbersCounter = () => {
  const { t } = useTranslation();

  return (
    <div className="flex w-full justify-center px-6">
      <div className="flex items-center justify-center gap-x-5 sm:gap-x-7">
        <div className="text-left text-5xl font-bold tracking-tighter sm:text-[3.2rem]">
          <NumbersCounterAnimation value={4} />+
        </div>
        <p className="max-w-44 text-left text-sm font-light leading-snug sm:text-base">
          {t("home.stats.softwareYears")}
        </p>
      </div>
    </div>
  );
};

export default NumbersCounter;
