import React from 'react';
import Skill from '../Skill/Skill';

// Ordered by what matters for AI & automation roles first.
const skills: { label: string; icon: string }[] = [
  { label: "AI Engineering", icon: "devicon-kdeneon-plain" },
  { label: "AI Agents", icon: "" },
  { label: "Claude", icon: "" },
  { label: "OpenAI", icon: "" },
  { label: "RAG", icon: "" },
  { label: "MCP", icon: "" },
  { label: "Evals", icon: "" },
  { label: "n8n", icon: "" },
  { label: "Web scraping", icon: "" },
  { label: "SEO · GEO · AEO", icon: "" },
  { label: "Python", icon: "devicon-python-plain colored" },
  { label: "TypeScript", icon: "devicon-typescript-plain colored" },
  { label: "Vue", icon: "devicon-vuejs-plain colored" },
  { label: "React", icon: "devicon-react-original colored" },
  { label: "JavaScript", icon: "devicon-javascript-plain colored" },
  { label: "NodeJS", icon: "devicon-nodejs-plain colored" },
  { label: "Supabase", icon: "devicon-supabase-plain colored" },
  { label: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { label: "MySQL", icon: "devicon-mysql-original colored" },
  { label: "Docker", icon: "devicon-docker-plain colored" },
  { label: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
  { label: "Laravel", icon: "devicon-laravel-original colored" },
  { label: "Shopify", icon: "devicon-shopify-plain colored" },
  { label: "Mercado Libre", icon: "" },
  { label: "TikTok Shop", icon: "" },
  { label: "Meta Ads", icon: "" },
  { label: "Google Ads", icon: "devicon-google-plain colored" },
  { label: "GraphQL", icon: "devicon-graphql-plain colored" },
  { label: "Git", icon: "devicon-git-plain colored" },
];

const SkillsGroup: React.FC = () => (
  <div className="flex flex-wrap gap-4">
    {skills.map((s) => (
      <Skill key={s.label} label={s.label} icon={s.icon} />
    ))}
  </div>
);

export default SkillsGroup;
