import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { SocialIconsAnimation } from "./ui/social-icons-animation";
import { useTranslation } from "react-i18next";

const iconData = [
  {
    nameKey: "social.linkedin",
    icon: <FaLinkedin className="size-full" />,
    hoverColor: "text-[var(--color-brand-linkedin)]",
    href: "https://www.linkedin.com/in/pavel-hurdalek/",
  },
  {
    nameKey: "social.github",
    icon: <FaGithub className="size-full" />,
    hoverColor: "text-[var(--color-brand-github)]",
    href: "https://github.com/huun121",
  },
  {
    nameKey: "social.email",
    icon: <IoMdMail className="size-full" />,
    hoverColor: "text-[var(--color-brand-email)]",
    href: "mailto:pajahurdalek@seznam.cz",
  },
];

const SocialIcons = () => {
  const { t } = useTranslation();
  const localizedIcons = iconData.map(({ nameKey, ...item }) => ({
    ...item,
    name: t(nameKey),
  }));

  return (
    <div>
      <SocialIconsAnimation items={localizedIcons} />
    </div>
  );
};

export default SocialIcons;
