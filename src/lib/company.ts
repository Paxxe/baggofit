/**
 * Who runs Baggofit: shown in the footer, on the About page and in the privacy notice.
 * Fields left null are simply not shown.
 */
export const company = {
  /** Legal name (ragione sociale). */
  name: "Renzo Passerini",
  /** Partita IVA. */
  vatNumber: null as string | null,
  city: null as string | null,
  country: { it: "Italia", en: "Italy" },
  email: "passerini.ric@gmail.com" as string | null,
};

/** "Renzo Passerini · P.IVA … · Città, Italia": the legal line for the footer and the About page. */
export function companyLine(language: "it" | "en") {
  const place = company.city ? `${company.city}, ${company.country[language]}` : company.country[language];
  return [company.name, company.vatNumber && `${language === "it" ? "P.IVA" : "VAT no."} ${company.vatNumber}`, place].filter(Boolean).join(" · ");
}
