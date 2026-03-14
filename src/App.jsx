import { useEffect, useMemo, useState } from "react";
import BackgroundEffects from "./components/BackgroundEffects";
import CustomCursor from "./components/CustomCursor";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedStripSection from "./components/FeaturedStripSection";
import RevealSection from "./components/RevealSection";
import SignatureShowcaseSection from "./components/SignatureShowcaseSection";
import AudienceSection from "./components/AudienceSection";
import FocusSection from "./components/FocusSection";
import ServicesSection from "./components/ServicesSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import CaseStudiesSection from "./components/CaseStudiesSection";
import WhyWorkSection from "./components/WhyWorkSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import GuidedChatbox from "./components/GuidedChatbox";
import {
  assetPaths,
  audienceModes,
  caseStudies,
  contactConfig,
  educationItems,
  experiences,
  focusModes,
  heroData,
  processCards,
  projectFilters,
  projects,
  services,
  skillGroups,
  tickerItems,
  whyWorkWithMe,
} from "./data/portfolioData";

export default function App() {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [selectedAudience, setSelectedAudience] = useState(audienceModes[0].key);
  const [selectedFocus, setSelectedFocus] = useState(0);
  const [portfolioFilter, setPortfolioFilter] = useState("all");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaderVisible(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  const activeAudience =
    audienceModes.find((item) => item.key === selectedAudience) || audienceModes[0];

  const filteredProjects = useMemo(() => {
    if (portfolioFilter === "all") return projects;
    return projects.filter((project) => project.kind === portfolioFilter);
  }, [portfolioFilter]);

  return (
    <div className="app-shell">
      <BackgroundEffects />
      <CustomCursor />
      <Loader visible={loaderVisible} />

      <main className="main-shell">
        <Header email={contactConfig.email} />
        <Hero
          heroData={heroData}
          contactConfig={contactConfig}
          services={services}
          projects={projects}
        />

        <RevealSection delay={0.02}>
          <FeaturedStripSection projects={projects} />
        </RevealSection>

        <RevealSection delay={0.04}>
          <SignatureShowcaseSection />
        </RevealSection>

        <RevealSection delay={0.06}>
          <AudienceSection
            audienceModes={audienceModes}
            activeAudience={activeAudience}
            selectedAudience={selectedAudience}
            setSelectedAudience={setSelectedAudience}
          />
        </RevealSection>

        <RevealSection delay={0.08}>
          <FocusSection
            focusModes={focusModes}
            selectedFocus={selectedFocus}
            setSelectedFocus={setSelectedFocus}
            tickerItems={tickerItems}
          />
        </RevealSection>

        <RevealSection delay={0.1}>
          <ServicesSection services={services} />
        </RevealSection>

        <RevealSection delay={0.12}>
          <ExperienceSection experiences={experiences} processCards={processCards} />
        </RevealSection>

        <RevealSection delay={0.14}>
          <ProjectsSection
            projectFilters={projectFilters}
            portfolioFilter={portfolioFilter}
            setPortfolioFilter={setPortfolioFilter}
            filteredProjects={filteredProjects}
          />
        </RevealSection>

        <RevealSection delay={0.16}>
          <CaseStudiesSection caseStudies={caseStudies} />
        </RevealSection>

        <RevealSection delay={0.18}>
          <WhyWorkSection
            whyWorkWithMe={whyWorkWithMe}
            educationItems={educationItems}
            skillGroups={skillGroups}
          />
        </RevealSection>

        <RevealSection delay={0.2}>
          <ContactSection contactConfig={contactConfig} cvPath={assetPaths.cv} />
        </RevealSection>
      </main>

      <Footer contactConfig={contactConfig} />
      <GuidedChatbox />
    </div>
  );
}