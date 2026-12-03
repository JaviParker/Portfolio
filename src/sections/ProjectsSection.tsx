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
          name={"JINSA — AI sales agents in production"}
          description={"Problem: at JINSA, an industrial instrumentation distributor, sales reps took 10–20 minutes to reply to a lead and hours to prepare a quote. What I built: RAG agents on Claude and OpenAI that answer customers, quote and follow up on sales over WhatsApp and the web, with MCP context from our systems (products, stock, prices), evals to keep improving them and hand-off to a person when needed; plus n8n flows that keep Microsip ERP, Kommo CRM and Shopify in sync. Result: 25–30+ new leads handled per day, replies and quotes in minutes (approx.), and 50,000+ product records normalized."}
          features={["RAG agents for support, quoting and sales follow-up", "Function calling and structured outputs that act on ERP and CRM", "MCP context: products, stock and prices", "Evals and human hand-off", "n8n sync of Microsip, Kommo and Shopify", "Dashboards to operate the agents and track results"]}
          skills={["Claude", "OpenAI", "RAG", "MCP", "Supabase (pgvector)", "n8n", "Python", "Shopify", "GraphQL", "Docker", "Kommo CRM", "Microsip ERP"]}
          // videoUrl="/assets/Jinsa.mp4"
          youtubeUrl="https://youtu.be/2uukMW_uIQY"
          androidImageSrc="/assets/Jinsa.jpg"
          repoUrl="https://www.jinsa.com.mx"
          linkLabel="Visit live site"
        />


        <ProjectDetailed
          id="paez"
          name={"Paez — multi-tenant logistics SaaS"}
          description={"A multi-role platform in production that runs the logistics of several distribution companies: orders, inventory, deliveries and sales stats, with separate apps for admins, clients and drivers. I built REST APIs, SQL data models and the Vue/Quasar and Ionic interfaces, tested with Jest and deployed on AWS (Aug 2024 – Jul 2025)."}
          features={["Multi-tenant, multi-role (admin, client, driver)", "Real-time delivery map", "Geolocation, messaging and weather APIs", "Sales and inventory charts", "AWS deployment"]}
          skills={["Laravel", "Vue", "Quasar", "Ionic", "TypeScript", "Python", "MySQL", "Jest", "AWS"]}
          // Replace videoUrl with youtubeUrl to use YouTube iframe (e.g., "https://www.youtube.com/embed/YOUR_ID?autoplay=1&mute=1&loop=1")
          // videoUrl="/assets/Paez.mp4"
          youtubeUrl="https://youtu.be/fRwqHXv7Q9k" 
          androidVideoSrc="/assets/Paez_vertical.mp4"
          androidYoutubeUrl=""
          repoUrl="https://github.com/JaviParker/RutasQ"
        />


        <ProjectDetailed
          id="dif"
          name={"DIF Durango — fleet management"}
          description={"Internship project for the State DIF of Durango: replaced paper records of the organization's vehicles with a web system to search and update each vehicle, with maintenance history and fuel usage reports."}
          features={["Vehicle records with search and updates", "Maintenance history", "Fuel usage reports", "REST API"]}
          skills={["Laravel", "Bootstrap CSS", "JavaScript", "MySQL"]}
          // videoUrl="/DIF1.mov"
          youtubeUrl="https://youtu.be/jDsSJnvVCNg"
          androidImageSrc="/assets/DIF1_Mobile.png"
          repoUrl="https://github.com/JaviParker/vehiculos-dif"
        />
        
        <ProjectDetailed
          id="militapp"
          name={"MilitApp — mobile app"}
          description={"A React Native app to manage troop data, meal times synchronized across devices and a live map for field operations, backed by Firebase."}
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
