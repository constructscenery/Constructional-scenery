type Award = {
  organisation: string;
  distinction: string;
  category: string;
  tone: "silver" | "gold" | "neutral";
  year?: string;
};

type AwardedProduction = {
  id: string;
  title: string;
  client: string;
  year: string;
  imageFile: string;
  imageAlt: string;
  credits: { role: string; name: string }[];
  awards: Award[];
};

const productions: AwardedProduction[] = [
  {
    id: "unavailable",
    title: "Unavailable",
    client: "Squarespace · Super Bowl LX",
    year: "2026",
    imageFile: "unavailable.jpg",
    imageAlt: "Black-and-white production still showing the practical geometric set built for Unavailable",
    credits: [
      { role: "Starring", name: "Emma Stone" },
      { role: "Director", name: "Yorgos Lanthimos" },
      { role: "Production Design", name: "James Price" },
      { role: "Set Construction", name: "Construct Scenery Limited" },
    ],
    awards: [
      { organisation: "Cannes Lions", distinction: "Silver Lion", category: "Film Craft / Production Design / Art Direction", tone: "silver" },
      { organisation: "ADC Awards", distinction: "Gold Cube", category: "Art Direction / Motion", tone: "gold" },
      { organisation: "The One Show", distinction: "Silver Pencil", category: "Craft / Art Direction", tone: "silver" },
    ],
  },
  {
    id: "the-father",
    title: "The Father",
    client: "Feature Film",
    year: "2020",
    imageFile: "the-father.jpg",
    imageAlt: "Production still from The Father",
    credits: [
      { role: "Production Design", name: "Peter Francis" },
      { role: "Set Decoration", name: "Cathy Featherstone" },
      { role: "Set Construction", name: "Construct Scenery Limited" },
    ],
    awards: [
      { organisation: "Academy Awards", distinction: "Nominee", category: "Best Production Design", tone: "neutral", year: "2021" },
      { organisation: "BAFTA", distinction: "Nominee", category: "Production Design", tone: "neutral", year: "2021" },
      { organisation: "British Film Designers Guild", distinction: "Winner", category: "Independent Feature Film – Contemporary", tone: "gold", year: "2021 awards" },
    ],
  },
  {
    id: "enola-holmes",
    title: "Enola Holmes",
    client: "Netflix · Feature Film",
    year: "2020",
    imageFile: "enola-holmes.jpg",
    imageAlt: "Production still from Enola Holmes",
    credits: [
      { role: "Production Design", name: "Michael Carlin" },
      { role: "Set Decoration", name: "Lisa Chugg" },
      { role: "Set Construction", name: "Construct Scenery Limited" },
    ],
    awards: [
      { organisation: "British Film Designers Guild", distinction: "Finalist", category: "International Studio Feature Film – Period", tone: "neutral", year: "2020 awards" },
    ],
  },
];

// Locally bundled photographs only. Adding another production does not require an API change.
// Place the approved original in src/assets/awards/ with the matching imageFile name.
const photographs = import.meta.glob("../../assets/awards/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-heading" className="scroll-mt-28 bg-background py-16 md:py-24">
      <div className="container-x">
        <header className="mb-10 md:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-chrome">International recognition</p>
            <h2 id="awards-heading" className="font-display text-5xl md:text-7xl text-balance leading-[0.95]">Awards &amp; recognition.</h2>
          </div>
          <p className="md:max-w-xs text-ink-soft">Celebrating award-winning and nominated productions brought to life by our construction team.</p>
        </header>

        <div className="space-y-8">
          {productions.map((production) => {
            const image = photographs["../../assets/awards/" + production.imageFile];
            return (
              <article key={production.id} aria-labelledby={"award-" + production.id} className="overflow-hidden rounded-2xl bg-zinc-950 text-white">
                <div className="px-6 pt-9 md:px-12 md:pt-12">
                  <img src="/LogoWhite.png" alt="Construct Scenery" width={112} height={112} loading="lazy" className="mx-auto h-24 w-24 object-contain md:h-28 md:w-28" />
                  <p className="mt-5 text-center text-[11px] uppercase tracking-[0.25em] text-zinc-400">Construct Scenery Limited</p>
                </div>
                {image && (
                  <img src={image} alt={production.imageAlt} loading="lazy" decoding="async" className="mt-8 mx-auto block w-full max-w-5xl object-contain" />
                )}
                <div className="px-6 py-10 md:px-12 md:py-14">
                  <header className="text-center">
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{production.client} · {production.year}</p>
                    <h3 id={"award-" + production.id} className="mt-3 font-display text-4xl md:text-6xl uppercase tracking-tight">{production.title}</h3>
                    <p className="mt-4 text-sm text-zinc-300">Selected awards and nominations for the production</p>
                  </header>
                  <ul className={"mt-10 grid divide-y divide-white/15 border-y border-white/15 " + (production.awards.length === 1 ? "grid-cols-1" : "md:grid-cols-3 md:divide-y-0 md:divide-x")}>
                    {production.awards.map((award) => (
                      <li key={award.organisation + award.category} className="px-4 py-8 text-center">
                        <p className="text-xs uppercase tracking-[0.18em] text-zinc-300">{award.organisation} · {award.year ?? production.year}</p>
                        <p className={"mt-3 font-display text-3xl md:text-4xl " + (award.tone === "gold" ? "text-[#D4AF37]" : "text-zinc-200")}>{award.distinction}</p>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-300">{award.category}</p>
                      </li>
                    ))}
                  </ul>
                  <dl className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-4 text-center sm:grid-cols-2">
                    {production.credits.map((credit) => (
                      <div key={credit.role}>
                        <dt className="text-[11px] uppercase tracking-[0.15em] text-zinc-400">{credit.role}</dt>
                        <dd className="mt-1 text-sm font-medium text-white">{credit.name}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="text-lg md:text-xl text-ink">A huge thank you to our exceptional team, whose skill, dedication and craftsmanship made these achievements possible.</p>
          <p className="mt-8 font-display text-xl md:text-2xl uppercase tracking-tight">We build your world.</p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-chrome">Forma ab chao</p>
        </div>
      </div>
    </section>
  );
}
