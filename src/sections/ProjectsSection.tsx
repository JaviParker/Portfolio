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
          name={"JINSA — AI-driven operations"}
          description={"JINSA, an industrial instrumentation distributor, ran sales, catalog and marketing by hand across many systems. I built the layer that connects and automates them: internal dashboards in Python, Vue.js and React; product sync across Shopify, TikTok Shop and Mercado Libre from Microsip ERP (stock, prices, product data); scraping and AI content pipelines for SEO, GEO and AEO; social content and Meta / Google Ads automation; and RAG agents on Claude and OpenAI that answer, quote and follow up on 25–30+ new leads a day, replying in minutes instead of 10–20 (approx.)."}
          features={["Internal dashboards that centralize operations (Python, Vue.js, React)", "Multichannel product sync: Shopify, TikTok Shop, Mercado Libre", "Automatic stock, price and product data updates from the ERP", "Scraping + AI pipelines for SEO, GEO and AEO", "Content creation, social distribution and Meta / Google Ads automation", "RAG sales agents with MCP, evals and human hand-off"]}
          skills={["Python", "Vue", "React", "n8n", "Claude", "OpenAI", "RAG", "MCP", "Shopify", "GraphQL", "Mercado Libre", "TikTok Shop", "Meta Ads", "Google Ads", "Supabase (pgvector)", "Docker", "Microsip ERP", "Kommo CRM"]}
          // videoUrl="/assets/Jinsa.mp4"
          youtubeUrl="https://youtu.be/g44lWFJ8WDY"
          siteUrl="https://www.jinsa.com.mx"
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
          youtubeUrl="https://youtu.be/J-e18WEF-MY"
          siteUrl="https://github.com/JaviParker/RutasQ"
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
          youtubeUrl="https://youtu.be/tAdN67hsO9A"
          siteUrl="https://github.com/JaviParker/vehiculos-dif"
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
          youtubeUrl="https://youtu.be/IEEauxzZerE"
          siteUrl="https://github.com/JaviParker/MilitApp"
          androidVideoSrc="assets/MilitApp_vertical.mov"
          androidYoutubeUrl=""
          repoUrl="https://github.com/JaviParker/MilitApp"
        />
      </section>
    </Suspense>

  );
};

export default ProjectsSection;
