import { lazy, Suspense } from "react";
const lazyProjecstDetails = lazy(() => import("../Components/ProjectDetailed/ProjectDetailed"));
import React from "react";

const ProjectDetailed = (props: React.ComponentProps<typeof lazyProjecstDetails>) => (
  <Suspense fallback={<div>Loading...</div>}>
    {React.createElement(lazyProjecstDetails, props)}
  </Suspense>
);
const ProjectsSection: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading projects...</div>}>
      <section
        id="projects"
        className="relative z-5 w-full mx-auto min-h-[75vh] flex flex-col justify-center items-center text-white px-4 md:px-8 space-y-24 md:space-y-32"
      >

        <ProjectDetailed
          id="jinsa"
          name={"JINSA Industrial Instruments"}
          description={"An ecommerce to sell industrial instruments developed in Shopify and improved with AI Agents, automations workflows, Dynamic Dashboards, graphql bulk updates, SEO optimizations and marketing integrations"}
          features={["AI Agents & Workflows", "Dynamic Dashboards", "SEO optimizations", "Marketing Automations", "Follow up customers automations"]}
          skills={["AI Agents & Workflows", "Google Ads and marketing tools", "n8n/Zapier/Make", "Claude/OpenClaw", "GraphQL", "VPS Servers", "Kommo CRM", "Microsip ERP"]}
          // videoUrl="/assets/Jinsa.mp4"
          youtubeUrl="https://youtu.be/2uukMW_uIQY"
          androidImageSrc="/assets/Jinsa.jpg"
          repoUrl="https://www.jinsa.com.mx"
        />


        <ProjectDetailed
          id="paez"
          name={"Paez logistics"}
          description={"An app multirole that manage the logistics of different distribution enterprises "}
          features={["Charts", "Map in real time", "AWS deployment", "Weather API", "Flask integration"]}
          skills={["Laravel", "Tailwind CSS", "JavaScript", "MySQL", "Vue", "Quasar", "Python", "AWS"]}
          // Replace videoUrl with youtubeUrl to use YouTube iframe (e.g., "https://www.youtube.com/embed/YOUR_ID?autoplay=1&mute=1&loop=1")
          // videoUrl="/assets/Paez.mp4"
          youtubeUrl="https://youtu.be/fRwqHXv7Q9k" 
          androidVideoSrc="/assets/Paez_vertical.mp4"
          androidYoutubeUrl=""
          repoUrl="https://github.com/JaviParker/RutasQ"
        />


        <ProjectDetailed
          id="dif"
          name={"Cars administration"}
          description={"Was a project where we improve the way how them managed the organization vehicles data"}
          features={["Api create and use", "Multi-data management", "Efficient design"]}
          skills={["Laravel", "Bootstrap CSS", "JavaScript", "MySQL"]}
          // videoUrl="/DIF1.mov"
          youtubeUrl="https://youtu.be/jDsSJnvVCNg"
          androidImageSrc="/assets/DIF1_Mobile.png"
          repoUrl="https://github.com/JaviParker/vehiculos-dif"
        />
        
        <ProjectDetailed
          id="militapp"
          name={"MilitApp"}
          description={"A project for the army that manage the data of the soldiers, manage the eating time and the map for raids"}
          features={["Synchronized timer between devices", "Map in real time", "Firebase", "Efficient design"]}
          skills={["React native", "Firebase", "JavaScript", "TypeScript"]}
          // videoUrl="assets/MilitApp.mp4"
          youtubeUrl="https://youtu.be/4DtpHRueda8"
          androidVideoSrc="assets/MilitApp_vertical.mov"
          androidYoutubeUrl=""
          repoUrl="https://github.com/JaviParker/MilitApp"
        />
      </section>
    </Suspense>

  );
};

export default ProjectsSection;
