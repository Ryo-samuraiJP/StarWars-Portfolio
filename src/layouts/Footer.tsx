import { useMediaQuery } from "react-responsive";
import SocialIcons from "../components/SocialIcons";
import { openCookieSettings } from "../lib/cookieConsentSettings";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });

  return (
    <footer className="px-4 pb-8 pt-12">
      <p className="mx-auto max-w-2xl text-xs text-yellow-500 sm:text-base">
        {t("footer.invitation")}
      </p>
      <motion.div
        className="flex justify-center py-14"
        initial={{
          opacity: 0,
          y: -100,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{ delay: isMobile ? 0.25 : 0.4, duration: 1.5 }}
        viewport={{ once: true }}
      >
        <SocialIcons />
      </motion.div>
      <motion.div
        className="flex flex-col sm:flex-row justify-center text-xs sm:text-sm lg:text-base font-light gap-x-1"
        initial={{
          opacity: 0,
          y: -100,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{ delay: isMobile ? 0.5 : 0.65, duration: 1.5 }}
        viewport={{ once: true }}
      >
        <p>{t("footer.copyright", { year: new Date().getFullYear(), name: t("person.fullName") })}</p>
        <div className="flex flex-row justify-center">
          <p>{t("footer.farewellPrefix")}</p>
          <p className="text-shadow-neon font-semibold">&nbsp;{t("footer.farewellHighlight")}&nbsp;</p>
          <p>{t("footer.farewellSuffix")}</p>
        </div>
      </motion.div>
      <div className="mx-auto mt-8 max-w-4xl border-t border-[var(--color-navigation-border)] pt-6 text-center text-xs leading-relaxed opacity-75 sm:text-sm">
        <p className="font-semibold">{t("footer.businessName")}</p>
        <p>{t("footer.registeredOffice")}</p>
        <p>
          {t("footer.companyId")} · {t("footer.tradeRegister")}
        </p>
        <button
          type="button"
          className="mt-3 cursor-pointer underline decoration-[var(--color-navigation-accent)] underline-offset-4 transition-opacity hover:opacity-70"
          onClick={openCookieSettings}
        >
          {t("cookies.settings")}
        </button>
      </div>
    </footer>
  );
};

export default Footer;
