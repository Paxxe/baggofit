import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { company, companyLine } from "@/lib/company";
import { getMessages, locales } from "@/lib/i18n";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as (typeof locales)[number])) notFound();
  return { title: locale === "it" ? "Informativa sulla privacy" : "Privacy" };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as (typeof locales)[number])) notFound();
  const messages = getMessages(locale);
  const italian = locale === "it";
  return <><SiteHeader locale={locale as "en" | "it"} messages={messages} /><main className="content-page"><p className="eyebrow"><span className="eyebrow-line" />BAGGOFIT</p><h1>{italian ? "Privacy, senza complicazioni." : "Privacy, without the fuss."}</h1><p className="content-lede">{italian ? "La configurazione del viaggio viene salvata nel browser del tuo dispositivo. Non serve un account e non chiediamo dati personali." : "Your trip configuration is stored in your browser. No account is needed and we do not ask for personal information."}</p><div className="content-columns"><section><h2>{italian ? "Dati salvati sul dispositivo" : "Data stored on your device"}</h2><p>{italian ? "Baggofit usa l'archiviazione locale per ricordare la configurazione tra le visite. Puoi cancellarla azzerando il configuratore o eliminando i dati del sito dal browser." : "Baggofit uses local storage to remember your configuration between visits. You can clear it by restarting the configurator or removing this site's data in your browser."}</p></section><section><h2>{italian ? "Link condivisi" : "Shared links"}</h2><p>{italian ? "Quando scegli di copiare un link, le impostazioni del viaggio sono codificate nell'indirizzo. Chiunque abbia il link può leggerle: evita di includere informazioni personali." : "When you copy a share link, your trip settings are encoded in its URL. Anyone with the link can read them, so do not include personal information."}</p></section><section><h2>{italian ? "Statistiche e cookie" : "Analytics and cookies"}</h2><p>{italian ? "Usiamo Google Tag Manager e Google Analytics per misurare in forma aggregata come viene usato il sito: pagine viste, passaggi dei configuratori, ricerche e click verso i negozi. Questi cookie vengono attivati solo se li accetti dal banner; puoi cambiare scelta in qualsiasi momento da \"Preferenze cookie\" in fondo alla pagina. Non vendiamo dati e non raccogliamo nome o email." : "We use Google Tag Manager and Google Analytics to measure, in aggregate, how the site is used: page views, planner steps, searches and clicks to stores. These cookies are only set if you accept them in the banner; you can change your choice at any time from \"Cookie preferences\" at the bottom of the page. We don't sell data or collect names or emails."}</p></section><section><h2>{italian ? "Servizi esterni" : "External services"}</h2><p>{italian ? "I link ai siti delle compagnie aeree aprono servizi esterni soggetti alle rispettive informative." : "Links to airline websites open external services governed by their own privacy notices."}</p></section><section><h2>{italian ? "Contatti" : "Contact"}</h2><p>{italian ? "Titolare del trattamento: " : "Data controller: "}{companyLine(italian ? "it" : "en")}.{company.email && <> {italian ? "Per qualsiasi richiesta sui tuoi dati scrivi a " : "For any request about your data, write to "}<a href={`mailto:${company.email}`}>{company.email}</a>.</>}</p></section></div></main><SiteFooter locale={locale as "en" | "it"} messages={messages} /></>;
}