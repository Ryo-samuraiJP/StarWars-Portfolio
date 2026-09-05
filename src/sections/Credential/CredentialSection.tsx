import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { CredentialCategory } from "../../data/credentialsData";
import CredentialTimeline from "./components/CredentialTimeline";

const CredentialSection = ({ category }: { category: CredentialCategory }) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ query: "(max-width: 767px)" });
  const isLaptop = useMediaQuery({ query: "(min-width: 1024px)" });

  return (
    <section id={category}>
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
        <p className="my-2 font-serif font-bold text-yellow-500 sm:text-lg">
          {t(`section.${category}.episode`)}
        </p>
        <p className="star-wars-font text-[1.75rem] text-yellow-500 sm:text-4xl md:text-5xl lg:text-[3.25rem]">
          {t(`section.${category}.title`)}
        </p>
        <p className="mb-6 mt-4 text-sm text-yellow-500 sm:text-base md:mb-10">
          {t(`section.${category}.subtitle`)}
        </p>
      </motion.div>
      <motion.div
        initial={{
          opacity: 0,
          y: isLaptop ? 100 : 0,
          x: isLaptop ? 0 : isMobile ? 100 : 200,
        }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        transition={{ delay: isMobile ? 0.25 : 0.4, duration: 1.5 }}
        viewport={{ once: true }}
      >
        <CredentialTimeline category={category} />
      </motion.div>
    </section>
  );
};

export default CredentialSection;
