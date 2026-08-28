import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "../theme/ThemeProvider";

const ThemeNotification = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const previousTheme = useRef(theme);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (previousTheme.current === theme) return;

    previousTheme.current = theme;
    setIsVisible(true);
    const timer = window.setTimeout(() => setIsVisible(false), 2600);
    return () => window.clearTimeout(timer);
  }, [theme]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            key={theme}
            role="status"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-full border border-[var(--color-theme-toast-border)] bg-[var(--color-theme-toast-background)] px-5 py-2.5 text-sm font-semibold tracking-wide text-[var(--color-theme-toast-accent)] shadow-[0_10px_34px_var(--color-theme-toast-glow)] backdrop-blur-xl sm:text-base"
          >
            {t(
              theme === "light"
                ? "controls.lightThemeMessage"
                : "controls.darkThemeMessage"
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeNotification;
