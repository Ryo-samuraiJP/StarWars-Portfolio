import {
  FaCode,
  FaDev,
  FaHandshake,
  FaHome,
  FaLaptopCode,
  FaPaperPlane,
} from "react-icons/fa";
import { IoBriefcase } from "react-icons/io5";

// Routes menu data in the navigation bar
export const routesMenu = [
  {
    id: "home",
    labelKey: "navigation.home",
    path: "/#home",
    icon: <FaHome />,
  },
  {
    id: "project",
    labelKey: "navigation.projects",
    path: "/#project",
    icon: <FaLaptopCode />,
  },
  {
    id: "technical-skill",
    labelKey: "navigation.skills",
    path: "/#technical-skill",
    icon: <FaCode />,
  },
  {
    id: "service",
    labelKey: "navigation.services",
    path: "/#service",
    icon: <FaHandshake />,
  },
  {
    id: "credential",
    labelKey: "navigation.credentials",
    path: "/#credential",
    icon: <IoBriefcase />,
  },
  {
    id: "tech-blog",
    labelKey: "navigation.blog",
    path: "/#tech-blog",
    icon: <FaDev />,
  },
  {
    id: "contact",
    labelKey: "navigation.contact",
    path: "/#contact",
    icon: <FaPaperPlane />,
  },
];
