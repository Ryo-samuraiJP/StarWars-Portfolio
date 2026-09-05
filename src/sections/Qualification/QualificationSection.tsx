import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { FaCertificate, FaLanguage } from "react-icons/fa6";

interface CertificationCopy {
  title: string;
  issuer: string;
  date: string;
}

interface LanguageCopy {
  name: string;
  level: string;
}

const QualificationSection = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });
  const certifications = t("qualifications.certifications.items", {
    returnObjects: true,
  }) as CertificationCopy[];
  const languages = t("qualifications.languages.items", {
    returnObjects: true,
  }) as LanguageCopy[];

  return (
    <section id="qualifications">
      <motion.hr
        className="my-24"
        initial={{ width: "0%", marginLeft: "50%" }}
        whileInView={{ width: "100%", marginLeft: "0%" }}
        transition={{ duration: isMobile ? 2 : 1.5 }}
        viewport={{ once: true }}
      />
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
      >
        <p className="my-2 font-serif font-bold text-yellow-500 sm:text-xl">
          {t("section.qualifications.episode")}
        </p>
        <p className="star-wars-font text-[1.75rem] text-yellow-500 sm:text-4xl md:text-5xl lg:text-[3.25rem]">
          {t("section.qualifications.title")}
        </p>
        <p className="mb-10 mt-4 text-sm text-yellow-500 sm:text-base">
          {t("section.qualifications.subtitle")}
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-5xl gap-6 text-left lg:grid-cols-[1.5fr_1fr]">
        <motion.div
          className="rounded-3xl border border-[var(--color-card-accent-50)] bg-[linear-gradient(180deg,var(--color-card-accent-80),var(--color-card-accent-fade))] p-6"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-100">
            <FaCertificate aria-hidden="true" />
            {t("qualifications.certifications.title")}
          </h3>
          <div className="space-y-4">
            {certifications.map((certification) => (
              <article
                key={`${certification.title}-${certification.date}`}
                className="border-b border-[var(--color-card-accent-50)] pb-4 last:border-0 last:pb-0"
              >
                <p className="font-semibold text-slate-100">{certification.title}</p>
                <p className="text-sm text-slate-400">{certification.issuer}</p>
                <p className="text-xs text-slate-500">{certification.date}</p>
              </article>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="rounded-3xl border border-[var(--color-card-accent-50)] bg-[linear-gradient(180deg,var(--color-card-accent-80),var(--color-card-accent-fade))] p-6"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 1.2 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-100">
            <FaLanguage aria-hidden="true" />
            {t("qualifications.languages.title")}
          </h3>
          <div className="space-y-4">
            {languages.map((language) => (
              <article
                key={language.name}
                className="border-b border-[var(--color-card-accent-50)] pb-4 last:border-0 last:pb-0"
              >
                <p className="font-semibold text-slate-100">{language.name}</p>
                <p className="text-sm text-slate-400">{language.level}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QualificationSection;
