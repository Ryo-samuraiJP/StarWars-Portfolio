import {
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiExpress,
  SiPython,
  SiMongodb,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiNodedotjs,
  SiReact,
  SiOracle,
  SiAmazonwebservices,
  SiTerraform,
} from "react-icons/si";

export interface Skill {
  labelKey: string;
  icon: React.ComponentType<{ size: string; color: string }>;
  color: string;
  size: string;
}

export const skillsData = [
  {
    id: 1,
    category: "frontend",
    skills: [
      {
        labelKey: "react",
        icon: SiReact,
        color: "var(--color-brand-react)",
        progress: 80,
      },
      {
        labelKey: "typescript",
        icon: SiTypescript,
        color: "var(--color-brand-typescript)",
        progress: 80,
      },
      {
        labelKey: "javascript",
        icon: SiJavascript,
        color: "var(--color-brand-javascript)",
        progress: 90,
      },
      {
        labelKey: "tailwindCss",
        icon: SiTailwindcss,
        color: "var(--color-brand-tailwind)",
        progress: 90,
      },
      {
        labelKey: "css3",
        icon: SiCss3,
        color: "var(--color-brand-css)",
        progress: 90,
      },
      {
        labelKey: "html5",
        icon: SiHtml5,
        color: "var(--color-brand-html)",
        progress: 95,
      },
    ],
  },
  {
    id: 2,
    category: "backend",
    skills: [
      {
        labelKey: "nodejs",
        icon: SiNodedotjs,
        color: "var(--color-brand-node)",
        progress: 60,
      },
      {
        labelKey: "expressjs",
        icon: SiExpress,
        color: "var(--color-brand-express)",
        progress: 60,
      },
      {
        labelKey: "mongodb",
        icon: SiMongodb,
        color: "var(--color-brand-mongodb)",
        progress: 50,
      },
      {
        labelKey: "oracleDb",
        icon: SiOracle,
        color: "var(--color-brand-oracle)",
        progress: 60,
      },
      {
        labelKey: "python",
        icon: SiPython,
        color: "var(--color-brand-python)",
        progress: 50,
      },
    ],
  },
  {
    id: 3,
    category: "cloud-devops",
    skills: [
      {
        labelKey: "aws",
        icon: SiAmazonwebservices,
        color: "var(--color-brand-aws)",
        progress: 40,
      },
      {
        labelKey: "git",
        icon: SiGit,
        color: "var(--color-brand-git)",
        progress: 70,
      },
      {
        labelKey: "github",
        icon: SiGithub,
        color: "var(--color-brand-github-skill)",
        progress: 80,
      },
      {
        labelKey: "githubActions",
        icon: SiGithubactions,
        color: "var(--color-brand-github-actions)",
        progress: 50,
      },
      {
        labelKey: "terraform",
        icon: SiTerraform,
        color: "var(--color-brand-terraform)",
        progress: 40,
      },
    ],
  },
];
