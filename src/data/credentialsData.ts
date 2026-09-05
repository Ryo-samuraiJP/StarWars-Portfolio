import {
  SiCsharp,
  SiDotnet,
  SiGit,
  SiJavascript,
  SiMicrosoftazure,
  SiMicrosoftsharepoint,
  SiPostgresql,
  SiReact,
  SiSap,
  SiTypescript,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { IconType } from "react-icons/lib";

export type CredentialCategory = "education" | "experience";

export interface CredentialData {
  id: string;
  category: CredentialCategory;
  skills?: string[];
}

export const iconMap: Record<string, IconType> = {
  ABAP: SiSap,
  CDS: SiSap,
  CSharp: SiCsharp,
  DotNet: SiDotnet,
  EntraId: SiMicrosoftazure,
  Git: SiGit,
  JavaScript: SiJavascript,
  PostgreSQL: SiPostgresql,
  React: SiReact,
  SAP: SiSap,
  SAPBW: SiSap,
  SAPUI5: SiSap,
  SharePoint: SiMicrosoftsharepoint,
  SQL: TbSql,
  TypeScript: SiTypescript,
};

export const credentialsData: CredentialData[] = [
  {
    id: "masaryk-university",
    category: "education",
    skills: ["CSharp", "DotNet", "React", "TypeScript", "SQL"],
  },
  {
    id: "politehnica-bucharest",
    category: "education",
    skills: ["CSharp", "SQL", "PostgreSQL"],
  },
  {
    id: "brno-university-technology",
    category: "education",
    skills: ["CSharp", "JavaScript", "SQL", "SAPBW"],
  },
  {
    id: "sap",
    category: "experience",
    skills: ["SAP", "SAPUI5", "ABAP", "CDS"],
  },
  {
    id: "icontio",
    category: "experience",
    skills: ["CSharp", "DotNet", "React", "TypeScript", "SQL", "SharePoint", "EntraId"],
  },
  {
    id: "but-sap-bw",
    category: "experience",
    skills: ["SAPBW", "SQL"],
  },
];
