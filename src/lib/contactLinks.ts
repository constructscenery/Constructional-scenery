export function contactLink(value: string): { href: string; text: string } | null {
  const text = value.trim();
  if (!text || text.length > 254) return null;
  if (/^(?:\+|00)?[0-9][0-9 ()-]{5,24}$/.test(text)) {
    const digits = text.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) return null;
    return { href: "tel:" + (text.startsWith("00") ? "+" + digits.slice(2) : text.startsWith("+") ? "+" + digits : digits), text };
  }
  if (/^[^\s@?:#<>"&]+@[^\s@?:#<>"&]+\.[^\s@?:#<>"&]+$/.test(text)) return { href: "mailto:" + text, text };
  return null;
}
export function contactLinks(data: {cta1Label:string;cta1Email:string;cta2Label:string;cta2Email:string}) {
  const seen = new Set<string>();
  return [[data.cta1Label,data.cta1Email],[data.cta2Label,data.cta2Email]].flatMap(([label,value])=>{
    const link = contactLink(value); if (!link || seen.has(link.href.toLowerCase())) return [];
    seen.add(link.href.toLowerCase()); return [{...link,label:label.trim()}];
  });
}
