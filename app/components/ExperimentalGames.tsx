import Image from "next/image";
import React from "react";
import { FaArrowRight, FaChevronDown, FaGithub } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

const GITHUB = "https://github.com/JohannesRabauer";
const PAGES = "https://johannesrabauer.github.io";

/**
 * Age rating as listed in § 5 Abs. 1 JMStV. § 5c Abs. 3 JMStV requires a clearly
 * visible label before a game starts, so every game needs one here.
 */
type AgeRating = 0 | 6 | 12 | 16 | 18;

interface Game {
  /** Repository name; also the GitHub Pages path and the image file name. */
  slug: string;
  name: string;
  description: string;
  age: AgeRating;
  /** Main reasons for the rating, shown next to it. */
  reasons?: string;
  /** Only part of the game is playable here. */
  demo?: boolean;
  /** The repository is not public, so there is no source link. */
  privateSource?: boolean;
}

/**
 * Only games that make no third-party request on load, use self-made or
 * properly licensed assets and show no personal data belong in this list.
 */
const games: Game[] = [
  {
    slug: "missing-mythos-demo",
    name: "Missing Mythos",
    description: "A first-person adventure in a hand-inked Greek myth: defend a sanctuary of Zeus when the dead rise. Free demo of the prologue, for computers.",
    age: 12,
    reasons: "Fights against skeletons and spirits, scary scenes",
    demo: true,
    privateSource: true,
  },
  {
    slug: "lampmates",
    name: "Lampmates",
    description: "Two blobs of lava lamp wax roll, climb and melt into each other. Free demo with the first of six worlds, alone or together.",
    age: 6,
    reasons: "Time pressure, optional online play",
    demo: true,
    privateSource: true,
  },
  {
    slug: "glimmerdeep",
    name: "Glimmerdeep",
    description: "A grim action role-playing game with dry humour. Pick one of seven classes and bring back the stolen flames.",
    age: 12,
    reasons: "Violence, some blood, scary scenes, optional online play",
  },
  {
    slug: "grand-theft-study",
    name: "Schulweg",
    description: "A retro top-down game: walk, ride and sneak to school through a small German town. Solo or in split screen.",
    age: 6,
    reasons: "Threats from bullies, time pressure",
  },
  {
    slug: "neon-city",
    name: "Neon City",
    description: "An open 3D city in the year 4000. Race, run your own shop and knock down buildings, alone or with up to 20 players.",
    age: 12,
    reasons: "Violence, chases, optional online play with chat",
  },
  {
    slug: "dibs",
    name: "Run Guy",
    description: "Run from the Stone Age to the future, grow your number and beat the boss. Alone or as two on one device.",
    age: 12,
    reasons: "Violence, blood (can be turned off)",
  },
  {
    slug: "k-multiplayer-3d-game",
    name: "Scooter Shooter",
    description: "A blocky 3D arena shooter with cars you design yourself. Against bots or with up to eight players.",
    age: 12,
    reasons: "Violence with firearms, optional online play",
  },
  {
    slug: "k-space-work",
    name: "Sauerstern",
    description: "Collect parts in space, watch your air and build a station among the stars. Alone or with up to four players.",
    age: 6,
    reasons: "Time pressure, optional online play",
  },
  {
    slug: "k-neon-bike-rush",
    name: "Neon Bike Rush",
    description: "Flip, jump and loop a neon motorbike through 100 levels in ten different worlds.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "k-highway-rush",
    name: "Highway Rush",
    description: "Dodge the traffic, collect coins and fire the nitro on three 3D roads. In German.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "l-xmas-ping-pong",
    name: "Nikolaus gegen Weihnachtsmann",
    description: "Christmas table tennis against the computer or a friend. First to five points wins. In German.",
    age: 0,
  },
  {
    slug: "swapfall",
    name: "Swapfall",
    description: "Turn-based tactics in which you are a hat. Jump from head to head and let everyone hit each other.",
    age: 6,
    reasons: "Slapstick violence",
  },
  {
    slug: "same-sheep",
    name: "Same Sheep",
    description: "Some of your sheep are wolves, and only their moonlit shadows give them away. Herd them into the pit.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "time-loan",
    name: "Time Loan",
    description: "Borrow time to slow the world down, then throw your debt at the clocks.",
    age: 6,
    reasons: "Time pressure, cartoon violence",
  },
  {
    slug: "figure-eight",
    name: "Figure Eight",
    description: "Skate figures on a frozen pond, then carry on upside down under the ice.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "fighter-kite",
    name: "Fighter Kite",
    description: "One button in a thunderstorm: charge your kite in the clouds and cut the rivals' lines.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "powder-trail",
    name: "Powder Trail",
    description: "Lay a trail of fireworks and ride the blasts across the rooftops.",
    age: 6,
    reasons: "Time pressure, cartoon explosions",
  },
  {
    slug: "periapsis",
    name: "Periapsis",
    description: "A gravity game with one button: catch comets, turn them into moons and feed them to the star.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "lag",
    name: "Lag",
    description: "Steer a distant probe by radio and bring home crystals. Every order has to fly there first.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "matador",
    name: "Matador",
    description: "Red is wet paint, and bulls charge whoever wears the most of it. Let them crash into each other.",
    age: 6,
    reasons: "Time pressure, slapstick violence",
  },
  {
    slug: "twang",
    name: "Twang",
    description: "Stretch a rubber band around pins, snap it and turn every shape into a beat.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "k-skystar-dash",
    name: "SkyStar Dash",
    description: "A one-button endless runner over the rooftops, collecting stars.",
    age: 6,
    reasons: "Time pressure",
  },
  {
    slug: "k-rechen-zombie-angriff",
    name: "Rechen-Zombie-Angriff",
    description: "Hungry zombies want your muffins. Solve their sums and stop them with water balloons. In German.",
    age: 6,
    reasons: "Time pressure, mild scares",
  },
  {
    slug: "k-uhr-lernen",
    name: "Sternenuhr",
    description: "Set, read and say the time, and build a living space colony along the way. In German.",
    age: 0,
  },
  {
    slug: "learning-game-germany",
    name: "Kluge Eule",
    description: "Explore a map with a wise owl: German, maths and general studies for primary school. In German and English.",
    age: 0,
  },
  {
    slug: "l-die-zaubertafel",
    name: "Die Zaubertafel",
    description: "Write your answer in chalk and the magic board reads it. Maths for school years 1 to 6. In German.",
    age: 0,
  },
];

/** The first games for everyone are always visible, the rest is behind the expander. */
const FEATURED = 8;

/**
 * Games from 12 on are kept apart from the ones for children: § 5 Abs. 5 JMStV
 * allows them without further barriers only if they are offered separately.
 */
const openGames = games.filter((game) => game.age < 12);
const olderGames = games.filter((game) => game.age >= 12);

function GameTile({ game }: { game: Game }) {
  const age = game.age === 0 ? "All ages" : `Ages ${game.age}+`;

  return (
    <article className="cyber-card group relative flex h-full flex-col overflow-hidden text-left focus-within:border-cyber-cyan/60">
      <div className="relative aspect-video overflow-hidden bg-black/40">
        <Image
          src={`/games/${game.slug}.webp`}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-md border border-white/20 bg-black/90 px-2.5 py-1 text-sm font-bold text-white">
          {age}
        </span>
        {game.demo && (
          <span className="absolute right-3 top-3 rounded-md border border-cyber-cyan/60 bg-black/90 px-2.5 py-1 text-sm font-bold text-cyber-cyan">
            Demo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold leading-snug text-white">
          <a
            href={`${PAGES}/${game.slug}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none after:absolute after:inset-0 after:content-['']"
          >
            {game.name}
          </a>
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-white/60">{game.description}</p>
        <p className="text-xs leading-relaxed text-white/70">
          {age}
          {game.reasons ? `: ${game.reasons.toLowerCase()}` : ""} (rated by the provider)
        </p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyber-cyan/85 transition-colors duration-200 group-hover:text-cyber-green">
            {game.demo ? "Play the demo" : "Play in browser"}
            <FaArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
          {!game.privateSource && (
            <a
              href={`${GITHUB}/${game.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${game.name} source on GitHub`}
              className="relative z-10 inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 font-mono text-xs text-white/50 transition-colors duration-200 hover:text-cyber-green focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan"
            >
              <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function GameGrid({ games }: { games: Game[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {games.map((game) => (
        <GameTile key={game.slug} game={game} />
      ))}
    </div>
  );
}

const ExperimentalGames: React.FC = () => {
  return (
    <section aria-labelledby="games-heading" className="w-full max-w-6xl px-4 pb-16 text-center">
      <SectionHeading
        id="games-heading"
        kicker="// playing"
        title="Experimental games"
        colorClass="text-cyber-cyan"
        dividerColor="#00f2fe"
      />
      <p className="mx-auto -mt-4 mb-8 max-w-2xl text-sm leading-relaxed text-white/60">
        Small browser games, free and without ads. They are experiments, so expect rough edges.
      </p>
      <GameGrid games={openGames.slice(0, FEATURED)} />
      <details className="group/more mt-8">
        <summary className="mx-auto inline-flex cursor-pointer list-none items-center gap-2 rounded-lg border border-cyber-cyan/40 px-5 py-2.5 font-mono text-sm text-cyber-cyan transition-colors duration-200 hover:border-cyber-green hover:text-cyber-green focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan [&::-webkit-details-marker]:hidden">
          <span className="group-open/more:hidden">Show {openGames.length - FEATURED} more games</span>
          <span className="hidden group-open/more:inline">Show fewer games</span>
          <FaChevronDown className="h-3 w-3 transition-transform duration-200 group-open/more:rotate-180" aria-hidden="true" />
        </summary>
        <div className="mt-8">
          <GameGrid games={openGames.slice(FEATURED)} />
        </div>
      </details>
      <div role="group" aria-labelledby="games-12-heading" className="mt-16 border-t border-white/10 pt-12">
        <h3 id="games-12-heading" className="text-2xl font-semibold text-white">
          Games for ages 12 and up
        </h3>
        <p className="mx-auto mb-8 mt-3 max-w-2xl text-sm leading-relaxed text-white/60">
          With fights or scary scenes. Not for younger children.
        </p>
        <GameGrid games={olderGames} />
      </div>
    </section>
  );
};

export default ExperimentalGames;
