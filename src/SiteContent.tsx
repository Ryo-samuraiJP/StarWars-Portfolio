import { lazy, Suspense, type ReactNode, useEffect, useRef, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import CookieConsent from "./components/CookieConsent";
import ThemeNotification from "./components/ThemeNotification";
import Footer from "./layouts/Footer";
import NavBar from "./layouts/NavBar";
import Home from "./sections/Home/Home";

const ProjectSection = lazy(() => import("./sections/Project/ProjectSection"));
const TechSkillSection = lazy(
  () => import("./sections/TechSkill/TechSkillSection")
);
const ServiceSection = lazy(() => import("./sections/Service/ServiceSection"));
const CredentialSection = lazy(
  () => import("./sections/Credential/CredentialSection")
);
const QualificationSection = lazy(
  () => import("./sections/Qualification/QualificationSection")
);
const ContactSection = lazy(() => import("./sections/Contact/ContactSection"));

const DeferredSection = ({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShouldRender(true);
        observer.disconnect();
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={shouldRender ? undefined : "min-h-[850px]"}
      aria-busy={!shouldRender}
    >
      {shouldRender && <Suspense fallback={null}>{children}</Suspense>}
    </section>
  );
};

const SiteContent = () => (
  <>
    <ThemeNotification />
    <CookieConsent />
    <div className="relative z-10 -mx-8 overflow-x-hidden px-8">
      <BrowserRouter>
        <NavBar />
        <Home />
        <DeferredSection id="service">
          <ServiceSection />
        </DeferredSection>
        <DeferredSection id="technical-skill">
          <TechSkillSection />
        </DeferredSection>
        <DeferredSection id="project">
          <ProjectSection />
        </DeferredSection>
        <DeferredSection id="education">
          <CredentialSection category="education" />
        </DeferredSection>
        <DeferredSection id="experience">
          <CredentialSection category="experience" />
        </DeferredSection>
        <DeferredSection id="qualifications">
          <QualificationSection />
        </DeferredSection>
        <DeferredSection id="contact">
          <ContactSection />
        </DeferredSection>
      </BrowserRouter>
      <Footer />
    </div>
  </>
);

export default SiteContent;
