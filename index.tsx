import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Sparkles } from "lucide-react";

import heroArt from "@/assets/hero.webp.asset.json";
import { CreditsCard } from "@/components/credits";
import { GameGrid, PlayLink } from "@/components/game-card";
import { btn, container, SectionHeading } from "@/components/kit";
import { CATEGORIES, GAMES, gamesIn } from "@/data/demo/games";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GAME STATION — Level up your gaming experience" },
      {
        name: "description",
        content: "Play featured and trending games with unlimited credits. Play more, enjoy more, no limits.",
      },
      { property: "og:title", content: "GAME STATION — Level up your gaming experience" },
      {
        property: "og:description",
        content: "Play featured and trending games with unlimited credits. Play more, enjoy more, no limits.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = GAMES.filter((game) => game.playable);
  const trending = gamesIn("trending").slice(0, 4);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroArt.url}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-background to-transparent" />
        <div className={cn(container, "py-20 sm:py-28 lg:py-36")}>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-1.5 text-sm font-semibold text-lime">
              <Sparkles aria-hidden="true" className="size-4" />
              Unlimited credits for every player
            </p>
            <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold text-balance sm:text-6xl lg:text-7xl">
              LEVEL UP YOUR <span className="text-gradient">GAMING</span> EXPERIENCE
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Jump into quick, colourful games, chase high scores and climb the leaderboard — with
              no limits on how much you play.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/games" className={btn.primary}>
                Explore Games
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/signup" className={btn.ghost}>
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={cn(container, "grid gap-20 pt-6")}>
        <CreditsCard />

        <section>
          <SectionHeading
            title="Featured games"
            description="Ready to play right now, straight in your browser."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {featured.map((game) => (
              <article
                key={game.slug}
                className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl border p-6"
              >
                <img
                  src={game.image}
                  alt=""
                  width={800}
                  height={600}
                  loading="lazy"
                  className="absolute inset-0 -z-20 size-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/60 to-transparent" />
                <p className="text-xs font-semibold tracking-[0.2em] text-lime uppercase">
                  {game.category}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{game.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{game.tagline}</p>
                <PlayLink game={game} className="mt-5 self-start" />
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            title="Trending games"
            description="What players are looking at this week."
            action={
              <Link to="/games" search={{ collection: "trending" }} className={btn.ghost}>
                <Flame aria-hidden="true" className="size-4 text-neon-pink" />
                See all trending
              </Link>
            }
          />
          <GameGrid games={trending} />
        </section>

        <section>
          <SectionHeading title="Pick your vibe" description="Browse by the kind of game you love." />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.name}
                to="/games"
                search={{ category: category.name }}
                className="glass rounded-2xl p-5 text-center font-display text-sm font-bold transition hover:-translate-y-1 hover:shadow-glow"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
