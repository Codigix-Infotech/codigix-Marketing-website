// growzen: fit titles and descriptions made by a page template to the lengths search engines show.
export function fitTitle(value: unknown, max = 60): string {
  const s = String(value ?? "").replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const parts = s.split(/\s[|\u2013\u2014-]\s/);
  let t = s;
  while (t.length > max && parts.length > 1) {
    parts.pop(); // the brand after the last separator goes first, the page's own words stay
    t = parts.join(" | ");
  }
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const i = cut.lastIndexOf(" ");
  return (i > 20 ? cut.slice(0, i) : cut).replace(/[\s,;:|\u2013\u2014-]+$/, "");
}

export function fitDesc(value: unknown, fallback = "", min = 70, max = 160): string {
  let s = String(value ?? "").replace(/\s+/g, " ").trim();
  if (s.length < min && fallback) s = (s ? s.replace(/[.\s]+$/, "") + ". " : "") + fallback.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const i = cut.lastIndexOf(" ");
  return (i > 40 ? cut.slice(0, i) : cut).replace(/[\s,;:-]+$/, "") + ".";
}
