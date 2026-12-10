// components/sections/ProjectDetailed.tsx
import SpotlightCard from "../SpotlightCard/SpotlightCard";
import ShinyText from "../../TextAnimations/ShinyText/ShinyText";
import Skill from "../Skill/Skill";
import Button from "../Button/Button";
import { Safari } from "../magicui/safari";
import Android from "../magicui/android";

interface ProjectDetailedProps {
  name: string;
  description: string;
  features: string[];
  skills: string[];
  videoUrl?: string;
  youtubeUrl?: string;
  siteUrl?: string;
  androidVideoSrc?: string;
  androidYoutubeUrl?: string;
  androidImageSrc?: string;
  repoUrl: string;
  linkLabel?: string;
  id: string;
}

// Mapeo entre tecnología y clase de icono
const iconMap: Record<string, string> = {
  React: "devicon-react-original colored",
  JavaScript: "devicon-javascript-plain colored",
  TypeScript: "devicon-typescript-plain colored",
  NextJs: "devicon-nextjs-plain",
  "Tailwind CSS": "devicon-tailwindcss-original colored",
  MySQL: "devicon-mysql-original colored",
  NodeJS: "devicon-nodejs-plain colored",
  Python: "devicon-python-plain colored",
  Laravel: "devicon-laravel-original colored",
  Postman: "devicon-postman-plain colored",
  Git: "devicon-git-plain colored",
  GitHub: "devicon-github-original",
  "React native": "devicon-react-original colored",
  Vue: "devicon-vuejs-plain colored",
  "Google Ads": "devicon-google-plain colored",
  Php: "devicon-php-plain colored",
  Ionic: "devicon-ionic-original colored",
  Quasar: "devicon-quasar-plain colored",
  Firebase: "devicon-firebase-plain colored",
  SonarQube: "devicon-sonarqube-plain colored",
  Docker: "devicon-docker-plain colored",
  PostgreSQL: "devicon-postgresql-plain colored",
  "Supabase (pgvector)": "devicon-supabase-plain colored",
  Shopify: "devicon-shopify-plain colored",
  GraphQL: "devicon-graphql-plain colored",
  Bootstrap: "devicon-bootstrap-plain colored",
  "Bootstrap CSS": "devicon-bootstrap-plain colored",
  Jest: "devicon-jest-plain colored",
  Figma: "devicon-figma-plain colored",
  AWS: "devicon-amazonwebservices-plain-wordmark colored",
};

export default function ProjectDetailed({
  name,
  description,
  features,
  skills,
  videoUrl,
  youtubeUrl,
  siteUrl,
  androidVideoSrc,
  androidYoutubeUrl,
  androidImageSrc,
  repoUrl,
  linkLabel = "View repository",
  id,
}: ProjectDetailedProps) {
  return (
    <section id={id} className="w-full max-w-[1450px] scroll-mt-20">
      <div className="flex flex-col lg:flex-row w-full gap-6">
        {/* IZQUIERDA: cards informativas */}
        <div className="flex flex-col gap-4 lg:w-1/3 xl:w-1/4 shrink-0">
          {/* PROYECTO */}
          <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.15)">
            <ShinyText text={name} className="text-lg md:text-xl font-bold mb-2" />
            <p className="text-xs md:text-sm text-zinc-300">{description}</p>
          </SpotlightCard>

          {/* FEATURES */}
          <SpotlightCard spotlightColor="rgba(255, 215, 0, 0.15)">
            <ShinyText text="Features" className="text-lg font-bold mb-2" />
            <ul className="text-xs md:text-sm text-zinc-300 space-y-1">
              {features.map((feature, index) => (
                <li key={index}>• {feature}</li>
              ))}
            </ul>
          </SpotlightCard>

          {/* TECNOLOGIAS */}
          <SpotlightCard spotlightColor="rgba(64, 255, 170, 0.15)">
            <ShinyText text="Technologies" className="text-lg font-bold mb-2" />
            <div className="flex flex-wrap gap-2">
              {skills.map((tech) => (
                <Skill
                  key={tech}
                  label={tech}
                  icon={iconMap[tech] || "devicon-plain"} // fallback
                />
              ))}
            </div>
          </SpotlightCard>

          {/* BOTÓN */}
          <div className="mt-auto pt-2">
            <Button
              className="w-full shadow-lg hover:scale-[1.02] transition-transform"
              label={linkLabel}
              onClick={() => window.open(repoUrl, "_blank")}
            />
          </div>
        </div>

        {/* DERECHA: Preview (Safari + Android) */}
        <div className="flex flex-col xl:flex-row gap-6 lg:w-2/3 xl:w-3/4 items-center xl:items-stretch justify-center relative bg-black/20 p-6 rounded-3xl border border-white/10 lg:self-center">
          
          <div className="w-full xl:w-[65%] flex-shrink-0 z-10 flex flex-col justify-center">
            {(videoUrl || youtubeUrl) && (
              <Safari url={siteUrl} videoSrc={videoUrl} youtubeSrc={youtubeUrl} className="w-full" />
            )}
          </div>
          
          <div className="w-full xl:w-[35%] flex justify-center items-center mt-4 xl:mt-0 z-20 xl:-ml-12">
            {androidImageSrc ? (
              <Android src={androidImageSrc} className="w-[50%] md:w-[40%] xl:w-auto xl:h-full drop-shadow-2xl" />
            ) : (androidVideoSrc || androidYoutubeUrl) ? (
              <Android videoSrc={androidVideoSrc} youtubeSrc={androidYoutubeUrl} className="w-[50%] md:w-[40%] xl:w-auto xl:h-full drop-shadow-2xl" />
            ) : null}
          </div>
          
        </div>
      </div>
    </section>
  );
}

