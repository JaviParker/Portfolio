import SpotlightCard from "../Components/SpotlightCard/SpotlightCard";
import ShinyText from "../TextAnimations/ShinyText/ShinyText";
import Skill from "../Components/Skill/Skill";

const jobs = [
  {
    role: "Software Engineer — AI & Automation",
    company: "JEC Instrumentación del Norte (JINSA)",
    context: "Industrial instrumentation and spare parts distributor",
    period: "Sep 2025 – Present",
    color: "rgba(64, 255, 170, 0.18)" as const,
    bullets: [
      "Designed and deployed RAG agents on Claude and OpenAI (Supabase/pgvector) for customer support, technical quoting and sales follow-up: 25–30+ new leads a day, replies in minutes instead of 10–20 min (approx.).",
      "Built agents that act on business systems through function calling and structured outputs, with validation and hand-off to a person when needed.",
      "Use MCP to give the agents context from our apps (products, stock, prices) and evals to keep improving the support and quoting agent.",
      "Built n8n flows that sync Microsip ERP, Kommo CRM and Shopify, and normalized 50,000+ product records from dozens of sources with Python.",
    ],
    stack: ["Claude", "OpenAI", "RAG", "MCP", "Evals", "n8n", "Python", "Supabase", "Docker"],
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
