import "./styles/App.css";
import { BrowserRouter } from "react-router-dom";
import Home from "./sections/Home/Home";
import NavBar from "./layouts/NavBar";
import ShootingStarsBackground from "./components/ShootingStarsBackground";
import TechSkillSection from "./sections/TechSkill/TechSkillSection";
import ProjectSection from "./sections/Project/ProjectSection";
import ServiceSection from "./sections/Service/ServiceSection";
import CredentialSection from "./sections/Credential/CredentialSection";
import TechBlogSection from "./sections/TechBlog/TechBlogSection";
import ContactSection from "./sections/Contact/ContactSection";
import Footer from "./layouts/Footer";
import { useEffect, useState } from "react";
import LoadingScreen from "./loadingScreen";
import { useTranslation } from "react-i18next";
import ThemeNotification from "./components/ThemeNotification";

function App() {
  const { t, i18n } = useTranslation();
  // Set that the loading screen is initially visible
  const [isLoading, setIsLoading] = useState(true);

  // Set that the loading screen is visible before the main content is displayed
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 8500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = t("meta.title");
    document.documentElement.lang = i18n.resolvedLanguage ?? "en";

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = t("meta.description");
  }, [i18n.resolvedLanguage, t]);

  return (
    <>
      <ShootingStarsBackground />
      <ThemeNotification />
      {isLoading ? (
        <div className="relative z-10">
          <LoadingScreen />
        </div>
      ) : (
        <div className="relative z-10 overflow-x-hidden">
          <BrowserRouter>
            <NavBar />
            <section id="home">
              <Home />
            </section>
            <section id="project">
              <ProjectSection />
            </section>
            <section id="skill">
              <TechSkillSection />
            </section>
            <section id="service">
              <ServiceSection />
            </section>
            <section id="credential">
              <CredentialSection />
            </section>
            <section id="blog">
              <TechBlogSection />
            </section>
            <section id="contact">
              <ContactSection />
            </section>
          </BrowserRouter>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
