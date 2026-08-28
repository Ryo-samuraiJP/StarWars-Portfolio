import { FaLinkedin, FaGithub, FaYoutube, FaDev } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { SocialIconsAnimation } from "./ui/social-icons-animation";
import { useTranslation } from "react-i18next";

const iconData = [
  {
    nameKey: "social.linkedin",
    icon: <FaLinkedin className="size-full" />,
    hoverColor: "text-[var(--color-brand-linkedin)]",
    href: "https://www.linkedin.com/in/ryoichihomma/",
  },
  {
    nameKey: "social.github",
    icon: <FaGithub className="size-full" />,
    hoverColor: "text-[var(--color-brand-github)]",
    href: "https://github.com/Ryo-samuraiJP",
  },
  {
    nameKey: "social.dev",
    icon: <FaDev className="size-full" />,
    hoverColor: "text-[var(--color-brand-dev)]",
    href: "https://dev.to/ryoichihomma",
  },
  {
    nameKey: "social.youtube",
    icon: <FaYoutube className="size-full" />,
    hoverColor: "text-[var(--color-brand-youtube)]",
    href: "https://www.youtube.com/@rh.project_gallery",
  },
  {
    nameKey: "social.email",
    icon: <IoMdMail className="size-full" />,
    hoverColor: "text-[var(--color-brand-email)]",
    href: "mailto:r.homma.inbox@gmail.com",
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
