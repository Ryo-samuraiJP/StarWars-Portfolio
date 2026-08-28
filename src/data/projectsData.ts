import { IoLogoGithub, IoLogoYoutube, IoMdOpen } from "react-icons/io";
import rag_chatbot from "./../assets/images/rag_chatbot.png";
import portfolio from "./../assets/images/portfolio.png";
import itone from "./../assets/images/itone.png";
import ai_visual_doppelganger from "./../assets/images/ai_visual_doppelganger.jpg";
import platemate from "./../assets/images/platemate.jpeg";
import platemate_architecture from "./../assets/images/platemate_architecture.png";
import campus_network_simulator from "./../assets/images/network_simulator.png";
import {
  SiAmazons3,
  SiAmazonwebservices,
  SiAndroidstudio,
  SiCisco,
  SiCss3,
  SiDiagramsdotnet,
  SiDotenv,
  SiFlask,
  SiGoogledrive,
  SiHtml5,
  SiJavascript,
  SiNumpy,
  SiOpensearch,
  SiPrezi,
  SiPython,
  SiReact,
  SiReacthookform,
  SiRender,
  SiTailwindcss,
  SiTypescript,
  SiUml,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";
import { TbApi, TbBrandFramerMotion } from "react-icons/tb";
import { FiDownload } from "react-icons/fi";
import { BsFiletypeXml } from "react-icons/bs";
import { AiOutlineJava } from "react-icons/ai";

export const projectsData = [
  {
    id: "rag-chatbot",
    image: rag_chatbot,
    genres: ["ai-ml"],
    links: [
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/RAG-Chatbot-in-AmazonBedrock",
      },
      {
        icon: SiGoogledrive,
        action: "docs",
        url: "https://drive.google.com/file/d/1q_Tdz_m4Zty3XiQAxinzxfZFH6I6k66z/view?usp=sharing",
      },
    ],
    tech_used: [
      { icon: SiAmazonwebservices, labelKey: "amazonBedrock" },
      { icon: SiAmazons3, labelKey: "amazonS3" },
      { icon: SiOpensearch, labelKey: "openSearchServerless" },
    ],
  },
  {
    id: "star-wars-portfolio",
    image: portfolio,
    genres: ["web"],
    links: [
      { icon: IoMdOpen, action: "live", url: "https://www.ryoichihomma.me/" },
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/StarWars-Portfolio",
      },
    ],
    tech_used: [
      { icon: SiReact, labelKey: "react" },
      { icon: SiVite, labelKey: "vite" },
      { icon: SiTypescript, labelKey: "typescript" },
      { icon: SiTailwindcss, labelKey: "tailwindCss" },
      { icon: TbBrandFramerMotion, labelKey: "framerMotion" },
      { icon: TbApi, labelKey: "apis" },
      { icon: SiDotenv, labelKey: "dotenv" },
      { icon: SiReacthookform, labelKey: "reactHookForm" },
      { icon: SiZod, labelKey: "zod" },
      { icon: SiVercel, labelKey: "vercel" },
    ],
  },
  {
    id: "itone",
    image: itone,
    genres: ["web"],
    links: [
      { icon: IoMdOpen, action: "live", url: "https://itone.vercel.app/" },
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/iTone",
      },
    ],
    tech_used: [
      { icon: SiReact, labelKey: "react" },
      { icon: SiVite, labelKey: "vite" },
      { icon: SiTailwindcss, labelKey: "tailwindCss" },
      { icon: SiJavascript, labelKey: "javascript" },
      { icon: SiVercel, labelKey: "vercel" },
    ],
  },
  {
    id: "ai-visual-doppelganger",
    image: ai_visual_doppelganger,
    genres: ["web", "ai-ml"],
    links: [
      {
        icon: IoMdOpen,
        action: "live",
        url: "https://ai-visual-doppelganger.onrender.com/",
      },
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/AI-Visual-Doppelganger",
      },
      {
        icon: IoLogoYoutube,
        action: "demo",
        url: "https://www.youtube.com/watch?v=VT6eddrVVOA&feature=youtu.be",
      },
    ],
    tech_used: [
      { icon: SiFlask, labelKey: "flask" },
      { icon: SiNumpy, labelKey: "numpy" },
      { icon: SiPython, labelKey: "python" },
      { icon: SiJavascript, labelKey: "javascript" },
      { icon: SiHtml5, labelKey: "html" },
      { icon: SiCss3, labelKey: "css" },
      { icon: SiRender, labelKey: "render" },
    ],
  },
  {
    id: "platemate",
    image: platemate,
    genres: ["mobile"],
    links: [
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/PlateMate",
      },
      {
        icon: IoLogoYoutube,
        action: "demo",
        url: "https://www.youtube.com/watch?v=N_yUfrnbgWI&feature=youtu.be",
      },
    ],
    tech_used: [
      { icon: AiOutlineJava, labelKey: "java" },
      { icon: BsFiletypeXml, labelKey: "xml" },
      { icon: SiAndroidstudio, labelKey: "androidStudio" },
    ],
  },
  {
    id: "platemate-architecture",
    image: platemate_architecture,
    genres: ["other"],
    links: [
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/PlateMate?tab=readme-ov-file#architectural-model",
      },
      {
        icon: SiPrezi,
        action: "demo",
        url: "https://prezi.com/view/U2BLmG4mcBCIPllKAI79/",
      },
    ],
    tech_used: [
      { icon: SiUml, labelKey: "uml" },
      { icon: SiDiagramsdotnet, labelKey: "diagramsNet" },
    ],
  },
  {
    id: "campus-network-simulator",
    image: campus_network_simulator,
    genres: ["other"],
    links: [
      {
        icon: IoLogoGithub,
        action: "github",
        url: "https://github.com/Ryo-samuraiJP/Campus-Network-Simulator",
      },
      {
        icon: SiGoogledrive,
        action: "docs",
        url: "https://drive.google.com/file/d/1EPAgZVmzu8FohEzQUeSY3xldoKdnoyNy/view?usp=sharing",
      },
      {
        icon: FiDownload,
        action: "download",
        url: "https://drive.usercontent.google.com/u/0/uc?id=1HVgYZu9RMIlfEn8bxssOG3lytE-uWUOh&export=download/",
      },
    ],
    tech_used: [{ icon: SiCisco, labelKey: "ciscoPacketTracer" }],
  },
];

export const genres = ["all", "ai-ml", "web", "mobile", "other"];

// Function to filter projects based on genre
export const filterProjects = (genre: string) => {
  if (genre === "all") {
    return projectsData;
  }
  return projectsData.filter((project) => project.genres.includes(genre));
};
