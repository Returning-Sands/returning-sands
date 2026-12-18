import Image from "next/image";
import Link from "next/link";
import {
  AFTERLIFE_BOOKLET,
  afterlifeArtists,
  afterlifeEssay,
  afterlifeUi,
  afterlifeWorks,
  workImage,
  type AfterlifeLocale,
} from "../../content/afterlife";
import { getContent } from "../../content";
import { ExternalArrow, Mark, SocialIcon } from "../primitives";

/**
 * Exhibition guide for "Returning Sands: An Afterlife" (Cairo). Reached from
 * the QR code at the show, so it has no site nav and no Donate button: the
 * show cannot solicit donations, and artwork sales go through the artists.
 */
export function AfterlifePage({ locale }: { locale: AfterlifeLocale }) {
  const t = afterlifeUi[locale];
  const site = getContent(locale);
  const instagram = site.social.networks.find((n) => n.network === "instagram");
  const email = site.about.contact.email;
  const artistName = Object.fromEntries(afterlifeArtists.map((a) => [a.id, a.name[locale]]));
  const home = locale === "ar" ? "/ar" : "/";

  return (
    <main className="flex-1 bg-sand-50 text-ink">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 pt-6">
        <Link href={home} aria-label={t.website}>
          <Mark tone="black" height={56} className="-rotate-3" />
        </Link>
        <Link href={t.languageSwitch.href} className="text-sm underline underline-offset-4 hover:text-ochre-600">
          {t.languageSwitch.label}
        </Link>
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-20">
        {/* Title block */}
        <section className="pt-10 pb-10 border-b border-ink/15">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ochre-600">{t.kicker}</p>
          <h1 className="mt-4 font-mono text-3xl sm:text-5xl font-bold leading-tight tracking-tight">{t.title}</h1>
          <p className="mt-5 font-mono text-sm sm:text-base">{t.dates}</p>
          <p className="mt-1 text-sm text-ink/70">{t.venue}</p>
          <p className="mt-1 text-sm text-ink/70">{t.curator}</p>
          <nav className="mt-8 flex flex-wrap gap-3 text-sm">
            {(["essay", "artists", "works"] as const).map((id) => (
              <a key={id} href={`#${id}`} className="rounded-full border border-ink/25 px-4 py-2 hover:bg-sand-100">
                {t.jump[id]}
              </a>
            ))}
          </nav>
        </section>

        {/* Essay */}
        <section id="essay" className="scroll-mt-6 py-12 border-b border-ink/15">
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">{t.essayHeading}</h2>
          <div className="mt-6 flex flex-col gap-5 text-[1.05rem] leading-relaxed text-ink/85">
            {afterlifeEssay[locale].map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="text-ink/70">{t.curator}.</p>
          </div>
        </section>

        {/* Artists */}
        <section id="artists" className="scroll-mt-6 py-12 border-b border-ink/15">
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">{t.artistsHeading}</h2>
          <div className="mt-6 flex flex-col">
            {afterlifeArtists.map((a) => (
              <details key={a.id} id={a.id} className="group border-t border-ink/10 py-4 first:border-t-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-lg font-bold">
                  {a.name[locale]}
                  <span aria-hidden className="text-ochre-600 transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4 flex flex-col gap-4 leading-relaxed text-ink/85">
                  {a.bio[locale].map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Artworks */}
        <section id="works" className="scroll-mt-6 py-12">
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">{t.worksHeading}</h2>
          <div className="mt-6 rounded-xl border-2 border-ink bg-sand-100 p-5 text-sm leading-relaxed">
            <p>{t.salesNote}</p>
            <p className="mt-2">
              {t.contactLead}{" "}
              <a href={`mailto:${email}?subject=${encodeURIComponent("Returning Sands: An Afterlife")}`} className="font-semibold underline underline-offset-4">
                {email}
              </a>
              .
            </p>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {afterlifeWorks.map((w) => (
              <li key={w.n} className="flex flex-col overflow-hidden rounded-xl border border-ink/15 bg-white">
                <div className="relative aspect-[4/3] bg-white">
                  <Image
                    src={workImage(w.n)}
                    alt={t.workAlt.replace("{n}", String(w.n)).replace("{artist}", artistName[w.artist])}
                    fill
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="object-contain p-3"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 border-t border-ink/10 p-4 text-sm">
                  <p className="font-mono text-xs text-ink/60">{w.n}</p>
                  <p className="font-mono font-bold">{artistName[w.artist]}</p>
                  {/* Titles and details are in English in both editions. */}
                  <div lang="en" dir="ltr" className="text-start text-ink/80">
                    {w.title && <p className="italic">{w.title}</p>}
                    <p>{w.details}</p>
                  </div>
                  <p className="mt-auto pt-2 font-mono">
                    {w.price ? <span lang="en" dir="ltr">{w.price}</span> : t.priceOnRequest}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Booklet, links, support */}
        <section className="flex flex-col gap-4 border-t border-ink/15 pt-10">
          <a href={AFTERLIFE_BOOKLET} className="inline-flex items-center gap-2 font-mono text-sm underline underline-offset-4">
            {t.booklet}
            <ExternalArrow />
          </a>
          <div className="flex flex-wrap gap-3">
            {instagram && (
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2 text-sm hover:bg-sand-100"
              >
                <SocialIcon name="instagram" className="h-4 w-4" />
                {t.instagram}
              </a>
            )}
            <Link href={home} className="inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2 text-sm hover:bg-sand-100">
              {t.website}
            </Link>
          </div>
          <div className="mt-4 flex items-center gap-5">
            <Image src="/partners/british-council.png" alt="British Council" width={137} height={40} className="h-9 w-auto" />
          </div>
          <p className="text-xs text-ink/60">{t.support}</p>
        </section>
      </div>
    </main>
  );
}
