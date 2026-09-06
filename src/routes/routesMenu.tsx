import {
  FaCode,
  FaCertificate,
  FaGraduationCap,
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
    id: "service",
    labelKey: "navigation.services",
    path: "/#service",
    icon: <FaHandshake />,
  },
  {
    id: "technical-skill",
    labelKey: "navigation.skills",
    path: "/#technical-skill",
    icon: <FaCode />,
  },
  {
    id: "experience",
    labelKey: "navigation.experience",
    path: "/#experience",
    icon: <IoBriefcase />,
  },
  {
    id: "project",
    labelKey: "navigation.projects",
    path: "/#project",
    icon: <FaLaptopCode />,
  },
  {
    id: "education",
    labelKey: "navigation.education",
    path: "/#education",
    icon: <FaGraduationCap />,
  },
  {
    id: "qualifications",
    labelKey: "navigation.qualifications",
    path: "/#qualifications",
    icon: <FaCertificate />,
  },
  {
    id: "contact",
    labelKey: "navigation.contact",
    path: "/#contact",
    icon: <FaPaperPlane />,
  },
];
