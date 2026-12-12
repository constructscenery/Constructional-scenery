import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";

type Award = { organisation: string; category: string; distinction: string; year: string };
type Production = {
  id: string; title: string; subtitle: string; year: string; designer: string; constructionCredit: string;
  imageUrl: string; imageAlt: string; visible: boolean; awards: Award[];
};
type Recognition = {
  enabled: boolean; eyebrow: string; headline: string; intro: string; otherHeading: string;
  gratitude: string; note: string; productions: Production[];
};

export const recognitionQuery = {
  queryKey: ["recognition"] as const,
  queryFn: () => apiFetch<Recognition | null>("/api/recognition"),
  staleTime: 0,
  retry: false as const,
};

function AwardDetails({ award }: { award: Award }) {
  return (
    <li className="flex items-start justify-between gap-4 border-t border-border py-3 text-[13px]">
      <div>
        <span className="font-medium text-ink">{award.organisation}</span>
        <span className="block text-xs text-ink-soft">{award.category} · {award.year}</span>
      </div>
      <span className="shrink-0 text-right font-medium text-ink">{award.distinction}</span>
    </li>
  );
}

export function Awards() {
  const { data, isError } = useQuery(recognitionQuery);
  // No hardcoded fallback: a hidden section, unavailable API or empty list never publishes draft claims.
  if (isError || !data?.enabled || !data.productions.length) return null;
  const [featured, ...others] = data.productions;

  return (
    <section id="awards" aria-labelledby="awards-heading" className="scroll-mt-28 border-t border-border bg-background py-16 md:py-24">
      <div className="container-x">
        <header className="mb-10 grid items-end gap-6 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.26em] text-chrome">{data.eyebrow}</p>
            <h2 id="awards-heading" className="font-display text-4xl leading-[1.03] text-balance md:text-6xl lg:text-7xl">{data.headline}</h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-ink-soft">{data.intro}</p>
        </header>
        <article className={"overflow-hidden rounded-2xl border border-border bg-fog " + (featured.imageUrl ? "grid md:grid-cols-[1.05fr_1fr]" : "")}>
          {featured.imageUrl && (
            <img src={featured.imageUrl} alt={featured.imageAlt} loading="lazy" decoding="async"
              className="block aspect-[4/3] h-full w-full object-cover md:aspect-auto md:min-h-[305px]"
            />
          )}
          <div className="flex flex-col justify-center p-6 md:p-9">
            <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-chrome">Featured recognition{featured.year ? " · " + featured.year : ""}</p>
            <h3 className="font-display text-3xl md:text-5xl">{featured.title}</h3>
            <p className="mb-5 mt-2 text-sm text-ink-soft">{featured.subtitle}</p>
            <ul>{featured.awards.map((a, i) => <AwardDetails key={i} award={a} />)}</ul>
            <div className="mt-4 space-y-1 text-xs text-ink-soft">
              <p>Production design — {featured.designer}</p>
              <p>Set construction — {featured.constructionCredit}</p>
            </div>
          </div>
        </article>
        {others.length > 0 && (
          <div className="mt-9">
            <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-chrome">{data.otherHeading}</h3>
            <div className="border-b border-border">
              {others.map(p => (
                <article key={p.id} className="grid gap-3 border-t border-border py-5 sm:grid-cols-[1.1fr_.9fr_1.65fr] sm:items-start sm:gap-5">
                  <div className="flex items-start gap-3">
                    {p.imageUrl && <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" className="h-14 w-20 shrink-0 rounded-md object-cover" />}
                    <div><h4 className="font-display text-xl">{p.title}</h4><p className="mt-1 text-xs text-ink-soft">{[p.subtitle, p.year].filter(Boolean).join(" · ")}</p></div>
                  </div>
                  <div className="space-y-1 text-[13px] text-ink-soft"><p>Production design · {p.designer}</p><p>Construction · {p.constructionCredit}</p></div>
                  <ul className="space-y-2 text-[13px] text-ink-soft">
                    {p.awards.map((a, i) => <li key={i}><span className="font-medium text-ink">{a.organisation} · {a.distinction}</span><span className="block text-xs">{a.category} · {a.year}</span></li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}
        <div className="mt-9 max-w-3xl">
          <p className="text-xl leading-relaxed tracking-tight text-ink md:text-2xl">{data.gratitude}</p>
          <p className="mt-4 text-xs text-ink-soft">{data.note}</p>
        </div>
      </div>
    </section>
  );
}
