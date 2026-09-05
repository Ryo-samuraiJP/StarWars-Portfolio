import {
  SiCsharp,
  SiCss3,
  SiDotnet,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMicrosoftsharepoint,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSap,
  SiTypescript,
} from "react-icons/si";
import { TbApi, TbSql } from "react-icons/tb";

export interface Skill {
  labelKey: string;
  icon: React.ComponentType<{
    size: string;
    color: string;
    "aria-hidden"?: boolean;
  }>;
  color: string;
}

export const skillsData: Array<{
  id: number;
  category: string;
  skills: Skill[];
}> = [
  {
    id: 1,
    category: "frontend",
    skills: [
      { labelKey: "react", icon: SiReact, color: "var(--color-brand-react)" },
      { labelKey: "typescript", icon: SiTypescript, color: "var(--color-brand-typescript)" },
      { labelKey: "javascript", icon: SiJavascript, color: "var(--color-brand-javascript)" },
      { labelKey: "sapUi5", icon: SiSap, color: "var(--color-brand-sap)" },
      { labelKey: "html5", icon: SiHtml5, color: "var(--color-brand-html)" },
      { labelKey: "css3", icon: SiCss3, color: "var(--color-brand-css)" },
    ],
  },
  {
    id: 2,
    category: "backend",
    skills: [
      { labelKey: "csharp", icon: SiCsharp, color: "var(--color-brand-csharp)" },
      { labelKey: "dotnet", icon: SiDotnet, color: "var(--color-brand-dotnet)" },
      { labelKey: "entityFramework", icon: SiDotnet, color: "var(--color-brand-dotnet)" },
      { labelKey: "abap", icon: SiSap, color: "var(--color-brand-sap)" },
      { labelKey: "restApis", icon: TbApi, color: "var(--color-brand-api)" },
      { labelKey: "python", icon: SiPython, color: "var(--color-brand-python)" },
    ],
  },
  {
    id: 3,
    category: "data-platforms",
    skills: [
      { labelKey: "sqlServer", icon: TbSql, color: "var(--color-brand-sql-server)" },
      { labelKey: "postgresql", icon: SiPostgresql, color: "var(--color-brand-postgresql)" },
      { labelKey: "mysql", icon: SiMysql, color: "var(--color-brand-mysql)" },
      { labelKey: "sapBw", icon: SiSap, color: "var(--color-brand-sap)" },
      { labelKey: "sharePoint", icon: SiMicrosoftsharepoint, color: "var(--color-brand-sharepoint)" },
      { labelKey: "git", icon: SiGit, color: "var(--color-brand-git)" },
    ],
  },
];
