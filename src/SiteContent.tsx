import { lazy, Suspense, type ReactNode } from "react";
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

const DeferredSection = ({ children }: { children: ReactNode }) => (
  <Suspense fallback={null}>{children}</Suspense>
);

const SiteContent = () => (
  <>
    <ThemeNotification />
    <CookieConsent />
    <div className="relative z-10 -mx-8 overflow-x-hidden px-8">
      <BrowserRouter>
        <NavBar />
        <Home />
        <DeferredSection>
          <ServiceSection />
        </DeferredSection>
        <DeferredSection>
          <TechSkillSection />
        </DeferredSection>
        <DeferredSection>
          <ProjectSection />
        </DeferredSection>
        <DeferredSection>
          <CredentialSection category="education" />
        </DeferredSection>
        <DeferredSection>
          <CredentialSection category="experience" />
        </DeferredSection>
        <DeferredSection>
          <QualificationSection />
        </DeferredSection>
        <DeferredSection>
          <ContactSection />
        </DeferredSection>
      </BrowserRouter>
      <Footer />
    </div>
  </>
);

export default SiteContent;
