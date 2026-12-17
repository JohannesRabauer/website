import Image from "next/image";
import React from "react";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import FeaturedClip from "./FeaturedClip";
import SectionHeading from "./SectionHeading";

const GITHUB = "https://github.com/JohannesRabauer";
const PAGES = "https://johannesrabauer.github.io";

interface Project {
  name: string;
  tag: string;
  description: string;
  image: string;
  /** Where the card leads: the project's own page. */
  href: string;
  /** Label for the card's main link, e.g. "Live site". */
  cta: string;
  repo: string;
}

const featured = {
  name: "GestureFX",
  tag: "Featured · Java · runs locally",
  description:
    "Turn your hands and face into live webcam effects: hearts from your finger, lightning between your fingertips, laser eyes, a thrown fireball. It runs on your own machine and shows up as a normal camera in Teams, Zoom and Meet.",
  href: `${PAGES}/gesturefx/`,
  cta: "See it in action",
  repo: `${GITHUB}/gesturefx`,
};

const projects: Project[] = [
  {
    name: "GraphRAG Lens",
    tag: "Teaching tool",
    description:
      "Upload a text corpus, watch it turn into a knowledge graph and see how each answer is built from it.",
    image: "/projects/graphrag-lens.webp",
    href: `${PAGES}/graph-rag-visualisation/`,
    cta: "Live site",
    repo: `${GITHUB}/graph-rag-visualisation`,
  },
  {
    name: "Laya Pixel Town",
    tag: "Simulation",
    description:
      "About a hundred pixel people live their day. Pause the town, click anyone and see how the model decided.",
    image: "/projects/laya-pixel-town.webp",
    href: `${PAGES}/laya-pixel-town/`,
    cta: "Live site",
    repo: `${GITHUB}/laya-pixel-town`,
  },
  {
    name: "Electronics Playground",
    tag: "For kids",
    description:
      "Soldering projects for ages 8 to 14, in German and English, each with a circuit simulator to try first.",
    image: "/projects/electronics-playground.webp",
    href: `${PAGES}/electronic-playground/`,
    cta: "Live site",
    repo: `${GITHUB}/electronic-playground`,
  },
  {
    name: "AI Diary",
    tag: "Local-first",
    description:
      "A private voice and text diary with a coach that asks questions afterwards. Your entries stay on your machine.",
    image: "/projects/ai-journal.webp",
    href: `${PAGES}/ai-journal/`,
    cta: "Project page",
    repo: `${GITHUB}/ai-journal`,
  },
  {
    name: "Quanta",
    tag: "Built live on stream",
    description:
      "Find your files by describing them in plain language. Built over a whole YouTube live-coding series.",
    image: "/projects/quanta.webp",
    href: "https://www.youtube.com/playlist?list=PLiY7ZRy4r3yYG-MiSm1JrSfVf-OkUozDS",
    cta: "Watch the series",
    repo: `${GITHUB}/quanta`,
  },
  {
    name: "Family Quest Board",
    tag: "Self-hosted",
    description:
      "A daily Kanban board for every family member, with points and a reward shop. Runs on a Raspberry Pi.",
    image: "/projects/family-quest-board.webp",
    href: `${PAGES}/family-quest-board/`,
    cta: "Project page",
    repo: `${GITHUB}/family-quest-board`,
  },
  {
    name: "Schulweg",
    tag: "Playable prototype",
    description:
      "A retro top-down browser game: walk, ride and sneak to school through a small town.",
    image: "/projects/schulweg.webp",
    href: `${PAGES}/grand-theft-study/`,
    cta: "Play in browser",
    repo: `${GITHUB}/grand-theft-study`,
  },
];

const tagClass =
  "font-mono text-[10px] uppercase tracking-[0.25em] text-white/45";

/** Secondary link to the repository; sits above the card's stretched main link. */
function SourceLink({ repo, name }: { repo: string; name: string }) {
  return (
    <a
      href={repo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} source on GitHub`}
      className="relative z-10 inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 font-mono text-xs text-white/50 transition-colors duration-200 hover:text-cyber-green focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan"
    >
      <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
      Source
    </a>
  );
}

function ProjectTile({ project }: { project: Project }) {
  return (
    <article className="cyber-card group relative flex h-full flex-col overflow-hidden text-left focus-within:border-cyber-cyan/60">
      <div className="relative aspect-video overflow-hidden bg-black/40">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className={tagClass}>{project.tag}</span>
        <h3 className="text-lg font-semibold leading-snug text-white">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none after:absolute after:inset-0 after:content-['']"
          >
            {project.name}
          </a>
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-white/60">
          {project.description}
        </p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyber-cyan/85 transition-colors duration-200 group-hover:text-cyber-green">
            {project.cta}
            <FaArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
          <SourceLink repo={project.repo} name={project.name} />
        </div>
      </div>
    </article>
  );
}

const Projects: React.FC = () => {
  return (
    <section aria-labelledby="projects-heading" className="w-full max-w-6xl px-4 pb-16 text-center">
      <SectionHeading
        id="projects-heading"
        kicker="// building"
        title="Projects"
        colorClass="text-cyber-green"
        dividerColor="#00ff9d"
      />

      {/* Featured project */}
      <article className="cyber-card group relative mb-5 grid overflow-hidden text-left focus-within:border-cyber-cyan/60 md:grid-cols-5">
        <div className="relative aspect-video overflow-hidden bg-black/50 md:col-span-3 md:aspect-auto md:min-h-[320px]">
          <FeaturedClip
            poster="/projects/gesturefx.jpg"
            webm="/projects/gesturefx.webm"
            mp4="/projects/gesturefx.mp4"
          />
          <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-cyber-green">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-green" aria-hidden="true" />
            live effects
          </span>
        </div>
        <div className="flex flex-col justify-center gap-3 p-6 md:col-span-2 md:p-8">
          <span className={`${tagClass} text-cyber-green/80`}>{featured.tag}</span>
          <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus:outline-none after:absolute after:inset-0 after:content-['']"
            >
              {featured.name}
            </a>
          </h3>
          <p className="text-sm leading-relaxed text-white/65 md:text-base">
            {featured.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-xl border border-cyber-green/45 bg-cyber-green/10 px-4 py-2.5 text-sm font-semibold text-cyber-green transition-all duration-200 group-hover:border-cyber-green/80 group-hover:bg-cyber-green/20">
              {featured.cta}
              <FaArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <SourceLink repo={featured.repo} name={featured.name} />
          </div>
        </div>
      </article>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project) => (
          <ProjectTile key={project.name} project={project} />
        ))}

        {/* Closing tile: everything else lives on GitHub */}
        <a
          href={`${GITHUB}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-full min-h-[220px] flex-col items-center justify-center gap-4 rounded-[1.25rem] border border-dashed border-white/15 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyber-green/50 hover:bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan"
        >
          <FaGithub className="h-10 w-10 text-white/30 transition-colors duration-200 group-hover:text-cyber-green" aria-hidden="true" />
          <span className="text-lg font-semibold text-white">More on GitHub</span>
          <span className="max-w-[16rem] text-sm leading-relaxed text-white/55">
            Live-coding demos, small games and experiments.
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyber-cyan/85 transition-colors duration-200 group-hover:text-cyber-green">
            Browse repositories
            <FaArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
};

export default Projects;
