import SpotlightCard from "../Components/SpotlightCard/SpotlightCard";
import ShinyText from "../TextAnimations/ShinyText/ShinyText";
import Skill from "../Components/Skill/Skill";

const jobs = [
  {
    role: "AI Engineer — Automation & Internal Platforms",
    company: "JEC Instrumentación del Norte (JINSA)",
    context: "Industrial instrumentation and spare parts distributor",
    period: "Sep 2025 – Present",
    color: "rgba(64, 255, 170, 0.18)" as const,
    bullets: [
      "Internal platforms: built dashboards and admin systems in Python, Vue.js and React that centralize and automate core processes — product administration, agent operation, campaigns and performance tracking — used daily by non-technical staff.",
      "Multichannel catalog: automated product administration and sync across Shopify, TikTok Shop and Mercado Libre from Microsip ERP — stock, prices and product data from a single source; normalized 50,000+ product records from dozens of sources.",
      "AI sales & support agents: RAG agents on Claude and OpenAI (Supabase/pgvector) that answer customers, quote and follow up on 25–30+ new leads a day, replying in minutes instead of 10–20 min (approx.); function calling, MCP context, evals and human hand-off.",
      "SEO, GEO & AEO: orchestrated web-scraping pipelines and AI content generation to continuously improve product pages and the site for search engines and AI answer engines.",
      "Marketing automation: automated content creation and social media distribution, and created and optimized Meta and Google Ads campaigns with AI-assisted workflows.",
    ],
    stack: ["Python", "Vue", "React", "n8n", "Claude", "OpenAI", "RAG", "MCP", "Shopify", "Mercado Libre", "TikTok Shop", "Meta Ads", "Google Ads", "Supabase", "Docker"],
  },
  {
    role: "Software Engineer — Full-Stack",
    company: "Paez Computación",
    context: "Software development company",
    period: "Aug 2024 – Jul 2025",
    color: "rgba(64, 121, 255, 0.18)" as const,
    bullets: [
      "Built REST APIs and SQL data models for a multi-tenant logistics SaaS in production, with Jest tests and AWS deployment.",
      "Developed the Vue/Quasar and Ionic interfaces for admins, clients and drivers, with real-time maps, messaging and weather APIs.",
    ],
    stack: ["Laravel", "Vue", "Ionic", "TypeScript", "Python", "MySQL", "AWS", "Jest"],
  },
];

const ExperienceSection: React.FC = () => (
  <section
    id="experience"
    className="relative z-5 w-full flex flex-col items-center text-white px-4 md:px-8 mb-40 scroll-mt-20"
  >
    <div className="w-full max-w-[1200px] flex flex-col gap-6">
      <ShinyText text="Experience" className="text-3xl font-bold" />
      {jobs.map((job) => (
        <SpotlightCard key={job.company} className="card-spotlight w-full h-auto" spotlightColor={job.color}>
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
            <h3 className="text-lg md:text-xl font-bold">{job.role}</h3>
            <span className="text-sm text-zinc-400 font-mono">{job.period}</span>
          </div>
          <p className="text-sm text-zinc-300 mb-3">
            {job.company} · <span className="text-zinc-400">{job.context}</span>
          </p>
          <ul className="text-sm text-zinc-200 space-y-2 mb-4">
            {job.bullets.map((b) => (
              <li key={b}>• {b}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {job.stack.map((s) => (
              <Skill key={s} label={s} icon="" />
            ))}
          </div>
        </SpotlightCard>
      ))}
    </div>
  </section>
);

export default ExperienceSection;
