import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { useTranslation } from "react-i18next";
import { HashLink } from "react-router-hash-link";
import { SupportedLanguage } from "../i18n";
import { routesMenu } from "../routes/routesMenu";
import { useTheme } from "../theme/ThemeProvider";

const NavBar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [activeRoute, setActiveRoute] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const currentLanguage: SupportedLanguage =
    i18n.resolvedLanguage === "cs" ? "cs" : "en";
  const nextLanguage: SupportedLanguage = currentLanguage === "en" ? "cs" : "en";

  useEffect(() => {
    const updateNavigationSurface = () => setIsScrolled(window.scrollY > 24);

    updateNavigationSurface();
    window.addEventListener("scroll", updateNavigationSurface, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavigationSurface);
    };
  }, []);

  useEffect(() => {
    const observedSections = routesMenu
      .map((route) => document.getElementById(route.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleSection?.target.id) setActiveRoute(visibleSection.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const changeLanguage = () => void i18n.changeLanguage(nextLanguage);
  const closeMenu = (routeId: string) => {
    setActiveRoute(routeId);
    setIsMenuOpen(false);
  };

  const languageLabel = t(
    nextLanguage === "cs" ? "controls.switchToCzech" : "controls.switchToEnglish"
  );
  const themeLabel = t(
    theme === "dark" ? "controls.switchToLight" : "controls.switchToDark"
  );

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 hidden border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 lg:block ${
          isScrolled
            ? "border-[var(--color-navigation-border)] bg-[var(--color-navigation-background)] shadow-[0_10px_36px_var(--color-navigation-shadow)] backdrop-blur-2xl"
            : "border-transparent bg-transparent shadow-none backdrop-blur-none"
        }`}
      >
        <div className="mx-auto flex max-w-screen-xl items-center gap-5 px-8 py-3">
          <HashLink
            smooth
            to="/#home"
            onClick={() => setActiveRoute("home")}
            className="flex min-w-36 flex-col text-left text-lg leading-[0.8] text-yellow-500 star-wars-font"
          >
            <span>{t("person.firstName")}</span>
            <span>{t("person.lastName")}</span>
          </HashLink>

          <div className="flex flex-1 items-center justify-center gap-1">
            {routesMenu.map((route) => (
              <HashLink
                key={route.id}
                smooth
                to={route.path}
                onClick={() => setActiveRoute(route.id)}
                className={`relative px-3 py-2 text-sm transition-colors duration-300 ${
                  activeRoute === route.id
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {activeRoute === route.id && (
                  <motion.span
                    layoutId="desktop-navigation-active"
                    className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[var(--color-navigation-accent)] shadow-[0_0_10px_var(--color-navigation-accent)]"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                {t(route.labelKey)}
              </HashLink>
            ))}
          </div>

          <div className="flex min-w-28 items-center justify-end gap-2">
            <button
              type="button"
              onClick={changeLanguage}
              aria-label={languageLabel}
              title={t("controls.language")}
              className="flex h-9 min-w-9 items-center justify-center rounded-xl border border-[var(--color-navigation-border)] px-2 text-xs font-semibold text-slate-100 transition-colors hover:bg-[var(--color-neon-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {currentLanguage.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={t("controls.theme")}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-navigation-border)] text-slate-100 transition-colors hover:bg-[var(--color-neon-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>
          </div>
        </div>
      </motion.nav>

      <button
        type="button"
        onClick={() => setIsMenuOpen(true)}
        aria-label={t("controls.openMenu")}
        aria-expanded={isMenuOpen}
        className="fixed right-4 top-4 z-40 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-navigation-border)] bg-[var(--color-navigation-background)] text-2xl text-slate-100 shadow-[0_12px_40px_var(--color-neon-soft)] backdrop-blur-xl transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
      >
        <IoMdMenu />
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--color-navigation-overlay)] px-6 py-5 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-start justify-between">
              <HashLink
                smooth
                to="/#home"
                onClick={() => closeMenu("home")}
                className="flex flex-col text-left text-2xl leading-[0.82] text-yellow-500 star-wars-font"
              >
                <span>{t("person.firstName")}</span>
                <span>{t("person.lastName")}</span>
              </HashLink>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label={t("controls.closeMenu")}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-navigation-border)] text-3xl text-slate-100 transition-transform hover:rotate-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <IoMdClose />
              </button>
            </div>

            <nav className="my-auto flex flex-col py-10">
              {routesMenu.map((route, index) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.055, duration: 0.35 }}
                >
                  <HashLink
                    smooth
                    to={route.path}
                    onClick={() => closeMenu(route.id)}
                    className={`group flex items-center gap-5 border-b border-[var(--color-navigation-border)] px-2 py-4 text-left text-2xl transition-colors sm:text-3xl ${
                      activeRoute === route.id
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <span className="text-xl text-[var(--color-navigation-accent)] transition-transform group-hover:scale-110">
                      {route.icon}
                    </span>
                    <span>{t(route.labelKey)}</span>
                  </HashLink>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[var(--color-navigation-border)] pt-5">
              <p className="text-sm text-slate-400">{t("person.fullName")}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={changeLanguage}
                  aria-label={languageLabel}
                  className="flex h-11 min-w-11 items-center justify-center rounded-xl border border-[var(--color-navigation-border)] px-3 text-sm font-semibold text-slate-100 hover:bg-[var(--color-neon-soft)]"
                >
                  {currentLanguage.toUpperCase()}
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-navigation-border)] text-slate-100 hover:bg-[var(--color-neon-soft)]"
                >
                  {theme === "dark" ? <FiSun /> : <FiMoon />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
