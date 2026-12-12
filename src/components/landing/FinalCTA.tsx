import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { ApiContact } from "@/lib/api/types";
import { contactLinks } from "@/lib/contactLinks";

export function FinalCTA() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["contact"], queryFn: () => apiFetch<ApiContact>("/api/contact"), staleTime: 0,
  });
  const links = data ? contactLinks(data) : [];
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 border-t border-white/10 bg-zinc-950 text-white py-7 md:py-9">
      <div className="container-x flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h2 id="contact-heading" className="font-display text-xl tracking-tight">Contact</h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
          {links.map(link => <a key={link.href} href={link.href} className="inline-flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 py-1 text-sm text-white/90 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"><span className="text-xs text-white/60">{link.label}</span><span className="break-all">{link.text}</span></a>)}
          {!links.length && <span className="text-sm text-white/60">{isPending ? "Loading contact details…" : isError ? "Contact details temporarily unavailable" : "Contact details unavailable"}</span>}
        </div>
      </div>
    </section>
  );
}
