import {
  SiAxios, SiC, SiCss3, SiExpress, SiGit, SiHtml5, SiJavascript,
  SiMongodb, SiNodedotjs, SiNpm, SiPostman, SiPython, SiReact,
  SiNextdotjs, SiTailwindcss, SiTypescript, SiTerraform,
  SiGithubactions, SiZod, SiDotenv, SiPnpm, SiVite,
} from "react-icons/si";
import { TbBrandCSharp, TbSql } from "react-icons/tb";
import { IconType } from "react-icons/lib";
import { VscIssues } from "react-icons/vsc";
import { FaAws, FaGithub, FaJava } from "react-icons/fa";
import { BiGitPullRequest } from "react-icons/bi";

export interface CredentialData {
  id: number;
  link?: string;
  skills?: string[];
}

export const iconMap: Record<string, IconType> = {
  AWS: FaAws, Axios: SiAxios, C: SiC, CSharp: TbBrandCSharp, CSS: SiCss3,
  dotenv: SiDotenv, Express: SiExpress, Git: SiGit, GitHub: FaGithub,
  GitHubActions: SiGithubactions, HTML: SiHtml5, Issues: VscIssues,
  Java: FaJava, JavaScript: SiJavascript, Javascript: SiJavascript,
  MongoDB: SiMongodb, Nextjs: SiNextdotjs, Nodejs: SiNodedotjs, Npm: SiNpm,
  Pnpm: SiPnpm, Postman: SiPostman, PR: BiGitPullRequest, Python: SiPython,
  React: SiReact, SQL: TbSql, TailwindCSS: SiTailwindcss,
  Terraform: SiTerraform, TypeScript: SiTypescript, Vite: SiVite, Zod: SiZod,
};

export const credentialsData: CredentialData[] = [
  { id: 1, skills: ["HTML", "CSS", "Javascript", "Python", "C", "CSharp", "Java", "SQL"] },
  { id: 2, link: "https://linkedin.com/learning/certificates/803e8821b44ffba87b7197906c766ae160efefe609423acb445fe05b36be4aaf", skills: ["Git"] },
  { id: 3, link: "https://www.linkedin.com/learning/certificates/22a39b3119134b734ac3abc509699e61b32d2bb54666fad1836db3a56df0b262", skills: ["TailwindCSS"] },
  { id: 4, link: "https://www.linkedin.com/learning/certificates/28cfba9d5c3d70debf8f2c7c46efb3fa102de5adc2b55bd9b5b44d459f757fba", skills: ["JavaScript"] },
  { id: 5, link: "https://www.linkedin.com/learning/certificates/b1b7f91bab341a0c7797ffab99bbb870c0b27788948c2a0f167961bf588a7b2c", skills: ["React"] },
  { id: 6, link: "https://www.linkedin.com/learning/certificates/380df32629ddb34d15bfb310997859381b9bdeef1c28234d3e5e3b22cb6047c0", skills: ["React"] },
  { id: 7, link: "https://www.linkedin.com/learning/certificates/184f14a6761bf0e83b7fd6c5e6ede55514376232b9ed3d0bca35ce5d9fed3a4a", skills: ["React"] },
  { id: 8, link: "https://www.linkedin.com/learning/certificates/857030b833069af903e03aac239b9479c0405f4081479ae4da690a98a7b1c0a3", skills: ["Nodejs"] },
  { id: 9, link: "https://www.linkedin.com/learning/certificates/ecc80862e5ea05d65658412eaedc5ac002d3d92599491bcdd842684dbbcf7ee8", skills: ["Npm"] },
  { id: 10, link: "https://www.linkedin.com/learning/certificates/bbf1d64296c83139045d071400b7c091d733ee8967ed45344c96e0a1ff9ad254", skills: ["Nodejs", "Express"] },
  { id: 11, link: "https://www.linkedin.com/learning/certificates/f6c2202dd61892832930034ca659d0e96e251fbe40f042528f2f6190c02ef136", skills: ["MongoDB"] },
  { id: 12, link: "https://www.linkedin.com/learning/certificates/5f3542772b67a72797c0eed1484ed5c11a9a6540b8c807c2c0929f493c85e636", skills: ["React"] },
  { id: 13, link: "https://www.linkedin.com/learning/certificates/61818883ca12e44eb248889d20fee5eceece0dec40d3b44b44aa6cf20d0a9d9e", skills: ["React", "MongoDB", "Nodejs", "Express", "Axios"] },
  { id: 14, link: "https://www.linkedin.com/learning/certificates/c1461cfbbf01c1e176a37c563e533bc1c5a79246275708c601dfbbd7e32b1bad", skills: ["Nodejs", "Express", "Postman"] },
  { id: 15, link: "https://www.linkedin.com/learning/certificates/cec30228eda55c8557ba32c6d10c3756af77ac25042db3e0633b2ace79458d70", skills: ["Nodejs", "Express", "Postman"] },
  { id: 16, link: "https://www.linkedin.com/learning/certificates/2fdb268d068088d639d54ee83a9bfc0d497cb9ee072a1ddee261cf29d8f6ef3f", skills: ["TypeScript"] },
  { id: 17 },
  { id: 18, skills: ["SQL"] },
  { id: 19, skills: ["Nextjs", "TypeScript", "CSS"] },
  { id: 20, skills: ["React", "Vite", "TypeScript", "Pnpm", "Zod", "dotenv", "TailwindCSS", "Git", "GitHub", "Issues", "PR", "GitHubActions", "Terraform", "AWS"] },
];
