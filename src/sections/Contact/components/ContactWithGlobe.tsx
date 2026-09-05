import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { Globe } from "./Globe";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";

const ContactWithGlobe = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });

  return (
    <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(24rem,1.15fr)]">
      {/* Framer motion animation for contact information */}
      <motion.div
        className="w-full text-left"
        initial={{
          opacity: 0,
          x: -200,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        transition={{ delay: isMobile ? 0.25 : 0.4, duration: 1.5 }}
        viewport={{ once: true }}
      >
        <div className="mb-6 text-lg font-semibold tracking-wide text-slate-100 lg:text-xl">
          {t("contact.getInTouch")}
        </div>
        <div className="grid gap-3 text-slate-500">
          <div
            className="relative z-10 rounded-2xl border border-[var(--color-card-accent-50)] bg-[var(--color-card-accent-fade)] p-4 transition-colors duration-300 hover:text-slate-300"
          >
            <a
              href="https://www.linkedin.com/in/pavel-hurdalek/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid grid-cols-[auto_1fr] items-center gap-x-3"
            >
              <FaLinkedin className="row-span-2 text-2xl" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-100 md:text-base">
                {t("contact.connect")}
              </span>
              <span className="text-sm hover:underline">
                {t("contact.linkedinHandle")}
              </span>
            </a>
          </div>
          <div
            className="relative z-10 rounded-2xl border border-[var(--color-card-accent-50)] bg-[var(--color-card-accent-fade)] p-4 transition-colors duration-300 hover:text-slate-300"
          >
            <a
              href="mailto:pajahurdalek@seznam.cz"
              target="_blank"
              rel="noopener noreferrer"
              className="grid grid-cols-[auto_1fr] items-center gap-x-3"
            >
              <IoMdMail className="row-span-2 text-2xl" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-100 md:text-base">
                {t("contact.email")}
              </span>
              <span className="text-sm hover:underline">
                {t("contact.emailAddress")}
              </span>
            </a>
          </div>
          <div className="relative z-10 rounded-2xl border border-[var(--color-card-accent-50)] bg-[var(--color-card-accent-fade)] p-4 transition-colors duration-300 hover:text-slate-300">
            <a
              href="https://github.com/huun121"
              target="_blank"
              rel="noopener noreferrer"
              className="grid grid-cols-[auto_1fr] items-center gap-x-3"
            >
              <FaGithub className="row-span-2 text-2xl" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-100 md:text-base">
                {t("contact.github")}
              </span>
              <span className="text-sm hover:underline">
                {t("contact.githubHandle")}
              </span>
            </a>
          </div>
          <div className="z-10 grid grid-cols-[auto_1fr] items-center gap-x-3 rounded-2xl border border-[var(--color-card-accent-50)] bg-[var(--color-card-accent-fade)] p-4">
            <FaLocationDot className="row-span-2 text-2xl" aria-hidden="true" />
            <span className="text-sm font-medium text-slate-100 md:text-base">
              {t("contact.locationLabel")}
            </span>
            <span className="text-sm">{t("contact.location")}</span>
          </div>
        </div>
      </motion.div>
      {/* Framer motion animation for Globe */}
      <motion.div
        className="flex min-h-[20rem] items-center justify-center overflow-hidden sm:min-h-[22rem] lg:min-h-[28rem]"
        initial={{
          opacity: 0,
          scale: 0,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
      >
        <Globe className="relative flex" />
      </motion.div>
    </div>
  );
};

export default ContactWithGlobe;
