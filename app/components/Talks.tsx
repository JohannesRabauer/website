import Link from "next/link";
import React from "react";
import { FaArrowRight, FaChalkboardTeacher } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

interface TalkLink {
  label: string;
  href: string;
}

interface Talk {
  title: string;
  subtitle?: string;
  year: string;
  /** Where the talk was given; each entry leads to its slides and links. */
  links: TalkLink[];
}

const GITHUB = "https://github.com/JohannesRabauer";

const talks: Talk[] = [
  {
    title: "Enterprise AI Trends That Actually Matter",
    subtitle: "What 100+ hours of AI live coding in Java taught me.",
    year: "2026",
    links: [
      { label: "JCON BTC", href: "/jcon-btc-2026/" },
      { label: "DCN JUG", href: "/dcn-jug-2026/" },
    ],
  },
  {
    title: "Ten Angry Comments Later",
    subtitle: "Stories about code reviews, teams, and yesterday's code.",
    year: "2026",
    links: [
      { label: "JCON", href: "/jcon-2026/" },
      { label: "JSD", href: "/jsd-2026/" },
      { label: "IT-Tage", href: "/it-tage-2026/" },
    ],
  },
  {
    title: "Dev-Stories mit Lerneffekt",
    subtitle: "Tales from the dev side, told together with Richard Fichtner.",
    year: "2025 / 2026",
    links: [
      { label: "JSD", href: "/jsd-2026/" },
      { label: "Slides 2025", href: `${GITHUB}/talk-2025-dev-stories-mit-lerneffekt` },
    ],
  },
  {
    title: "Spring-Data-Eclipse-Store",
    subtitle: "Slides and the live demo, including the finished code.",
    year: "2024",
    links: [
      { label: "Slides and demo", href: `${GITHUB}/talk-2024-spring-data-eclipse-store` },
    ],
  },
];

const chipClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-cyber-pink/30 bg-cyber-pink/[0.07] px-3 py-1.5 font-mono text-xs text-white/80 transition-all duration-200 hover:border-cyber-pink/70 hover:bg-cyber-pink/[0.16] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan";

function TalkChip({ link }: { link: TalkLink }) {
  const content = (
    <>
      {link.label}
      <FaArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
    </>
  );

  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={chipClass}>
        {content}
      </Link>
    );
  }

  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={chipClass}>
      {content}
    </a>
  );
}

const Talks: React.FC = () => {
  return (
    <section aria-labelledby="talks-heading" className="w-full max-w-4xl px-4 pb-20 text-center">
      <SectionHeading
        id="talks-heading"
        kicker="// speaking"
        title="Talks"
        colorClass="text-cyber-pink"
        dividerColor="#f107a3"
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {talks.map((talk) => (
          <article key={talk.title} className="cyber-card flex flex-col gap-3 p-6 text-left">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
                {talk.year}
              </span>
              <FaChalkboardTeacher className="h-4 w-4 text-cyber-pink/60" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold leading-snug text-white">{talk.title}</h3>
            {talk.subtitle && (
              <p className="flex-1 text-sm leading-relaxed text-white/60">{talk.subtitle}</p>
            )}
            <div className="mt-1 flex flex-wrap gap-2" aria-label={`${talk.title}: slides and links`}>
              {talk.links.map((link) => (
                <TalkChip key={link.href} link={link} />
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-white/55">
        Recordings are in the{" "}
        <a
          href="https://www.youtube.com/playlist?list=PLiY7ZRy4r3ybVkunRsGPkc-VBG3-pIBQ2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyber-cyan underline decoration-cyber-cyan/40 underline-offset-4 transition-colors hover:text-cyber-green"
        >
          Tech and Conference Talks playlist
        </a>
        .
      </p>
    </section>
  );
};

export default Talks;
