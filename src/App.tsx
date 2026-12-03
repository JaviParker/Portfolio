import { useEffect, useState, Suspense, lazy } from "react";
import "./App.css";
import { Toaster } from "sonner";
import Navbar from "./Components/Navbar/Navbar";
import WorkSection from "./sections/WorkSection";

// Lazy load below-the-fold components
const ProjectsSection = lazy(() => import("./sections/ProjectsSection"));
const AboutSection = lazy(() => import("./sections/AboutSection"));
const ExperienceSection = lazy(() => import("./sections/ExperienceSection"));
const ContactSection = lazy(() => import("./sections/ContactSection"));
const Background = lazy(() => import("./sections/Background"));

function App() {
  const [radioFixed, setRadioFixed] = useState(false);
  const radioOptions = ["Work", "About", "Projects", "Contact"];
  const [,setSelectedRadio] = useState(radioOptions[0]);

  // Detect which section is currently visible by listening to scroll on <main>
  const useSectionObserver = (sectionIds: string[]) => {
    const [activeSection, setActiveSection] = useState(sectionIds[0]);

    useEffect(() => {
      const scrollRoot = document.querySelector('main');
      if (!scrollRoot) return;

      let rafId: number | null = null;

      const detectActive = () => {
        const navbarHeight = 80;
        let closest: string = sectionIds[0];
        let closestDistance = Infinity;

        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          // Distance from section top to the navbar bottom
          const rect = el.getBoundingClientRect();
          const dist = Math.abs(rect.top - navbarHeight);
          if (rect.top <= navbarHeight + rect.height * 0.5 && dist < closestDistance) {
            closestDistance = dist;
            closest = id;
          }
        }

        // Special case: if we're near the bottom, force last section
        if (scrollRoot.scrollHeight - scrollRoot.scrollTop - scrollRoot.clientHeight < 100) {
          closest = sectionIds[sectionIds.length - 1];
        }
        // Special case: if we're near the top, force "work" (runs after bottom check to take priority on initial load)
        if (scrollRoot.scrollTop < 100) {
          closest = sectionIds[0];
        }

        setActiveSection(closest);
      };

      const onScroll = () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(detectActive);
      };

      scrollRoot.addEventListener('scroll', onScroll, { passive: true });
      // Run once on mount
      detectActive();

      return () => {
        scrollRoot.removeEventListener('scroll', onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, [sectionIds]);

    return activeSection;
  };



  const sectionIds = ["work", "about", "experience", "projects", "contact"];
  const activeSection = useSectionObserver(sectionIds);

  useEffect(() => {
    setSelectedRadio(activeSection);
  }, [activeSection]);

  useEffect(() => {
    if (activeSection !== "work") {
      setRadioFixed(true);
    } else {
      setRadioFixed(false);
    }
  }, [activeSection]);

  return (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <main className="relative overflow-scroll bg-black">
        <Toaster position="top-center" richColors />
        
        <Navbar
          radioFixed={radioFixed}
          sectionIds={sectionIds}
          activeSection={activeSection}
        />
        
        {/* WORK - Eagerly loaded for faster First Contentful Paint */}
        <WorkSection />

        {/* Lazy loaded sections */}
        <Suspense fallback={null}>
          <Background/>
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection/>
        </Suspense>
      </main>
    </>
  );
}

export default App;
