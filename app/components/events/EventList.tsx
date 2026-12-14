import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "../../content";
import { Reveal } from "../../Reveal";
import { PerfSeam } from "../../Stamp";
import { Arrow, BrandStamp, ExternalArrow, btn } from "../primitives";

type Events = SiteContent["events"];
type City = Events["cities"][number];
type Item = City["items"][number];

function ctaFor(t: Events, item: Item) {
  if (item.cta) return item.cta;
  const subject = t.defaultCta.subject.replace("{event}", item.title);
  return {
    label: t.defaultCta.label,
    href: `mailto:${t.defaultCta.email}?subject=${encodeURIComponent(subject)}`,
  };
}

/** True once `endsOn` has finished in every time zone (UTC-12), so an event
 *  never drops off while it is still that day somewhere. The events routes
 *  revalidate hourly, so this flips without a redeploy. */
function isPast(item: Item, now: number) {
  return item.endsOn ? now > Date.parse(`${item.endsOn}T23:59:59-12:00`) : false;
}

/** The three city blocks (Cairo, London, New York), each with an anchor id,
 *  showing upcoming events. Finished events collect in "Past events" below. */
export function EventList({ t }: { t: Events }) {
  const now = Date.now();
  const past = t.cities
    .flatMap((c) => c.items.filter((it) => isPast(it, now)).map((it) => ({ city: c.city, it })))
    .sort((a, b) => (b.it.endsOn ?? "").localeCompare(a.it.endsOn ?? ""));

  return (
    <section className="bg-nile-900 text-sand-50 grain">
      <PerfSeam dark />
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-20 sm:py-28 flex flex-col gap-20 sm:gap-28">
        {t.cities.map((c) => {
          const upcoming = c.items.filter((it) => !isPast(it, now));
          return (
            <Reveal as="section" key={c.id} id={c.id} className="scroll-mt-28 reveal-lg">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-sand-100/15 pb-6">
                <div>
                  <p className="kicker text-sand-300 mb-3">{c.when}</p>
                  <h2 className="font-display text-5xl sm:text-6xl leading-none">{c.city}</h2>
                </div>
                {c.body ? <p className="text-sand-100/70 max-w-md">{c.body}</p> : null}
              </div>
              {upcoming.length === 0 ? (
                <p className="italic text-sand-100/60">{t.moreSoon}</p>
              ) : (
                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcoming.map((it, i) => (
                    <UpcomingCard key={it.title} t={t} it={it} delay={i * 100} />
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}

        {past.length > 0 && (
          <Reveal as="section" id="past" className="scroll-mt-28 reveal-lg">
            <div className="mb-10 border-b border-sand-100/15 pb-6">
              <h2 className="font-display text-4xl sm:text-5xl leading-none">{t.pastHeading}</h2>
            </div>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {past.map(({ city, it }, i) => (
                <PastCard key={it.title} t={t} city={city} it={it} delay={i * 100} />
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function UpcomingCard({ t, it, delay }: { t: Events; it: Item; delay: number }) {
  const cta = ctaFor(t, it);
  return (
    <Reveal
      as="li"
      className="rounded-2xl border border-sand-100/15 bg-sand-50/[0.04] p-8 flex flex-col gap-4 reveal"
      delay={delay}
    >
      {(it.stamp || it.partnerLogo) && (
        <div className="flex items-center gap-5 mb-2">
          {it.stamp && <BrandStamp name={it.stamp} height={82} className="-rotate-2" />}
          {it.partnerLogo && (
            <Image
              src={it.partnerLogo.src}
              alt={it.partnerLogo.alt}
              width={137}
              height={40}
              className="h-10 w-auto opacity-90"
            />
          )}
        </div>
      )}
      <h3 className="font-display text-2xl text-sand-50">{it.title}</h3>
      <p className="text-sand-300 uppercase tracking-[0.14em] text-[0.7rem]">{it.date}</p>
      {/* Projects (e.g. the oral history) have no venue line. */}
      {!it.project && (
        <p className={`text-sm ${it.venue ? "text-sand-100/75" : "italic text-sand-100/55"}`}>
          {it.venue ?? t.venueTba}
        </p>
      )}
      <div className="text-sand-100/80 text-sm leading-relaxed flex-1 flex flex-col gap-3">
        {it.description.split(/\n\s*\n/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {/* A real RSVP/ticket link opens in a new tab and is filled, so it
          stands out from the "email us" fallback on other events. Links to
          our own pages stay in the tab. */}
      {it.cta && it.cta.href.startsWith("/") ? (
        <Link href={it.cta.href} className={`${btn.lightOutline} text-sm self-start mt-2`}>
          {it.cta.label}
          <Arrow />
        </Link>
      ) : it.cta ? (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn.lightFilled} text-sm self-start mt-2`}
        >
          {cta.label}
          <ExternalArrow />
        </a>
      ) : (
        <a href={cta.href} className={`${btn.lightOutline} text-sm self-start mt-2`}>
          {cta.label}
          <Arrow />
        </a>
      )}
    </Reveal>
  );
}

/** A finished event: photo (if any), recap instead of the description, and
 *  no ticket or email button. */
function PastCard({ t, city, it, delay }: { t: Events; city: string; it: Item; delay: number }) {
  return (
    <Reveal
      as="li"
      className="rounded-2xl border border-sand-100/15 bg-sand-50/[0.04] overflow-hidden flex flex-col reveal"
      delay={delay}
    >
      {it.photo && (
        <figure className="relative">
          <div className="relative aspect-[3/2]">
            <Image
              src={it.photo.src}
              alt={it.photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          {/* Credit sits under the photo so it never covers text in the image. */}
          {it.photo.credit && (
            <figcaption className="px-8 pt-3 text-[0.7rem] text-sand-100/55">{it.photo.credit}</figcaption>
          )}
        </figure>
      )}
      <div className="p-8 flex flex-col gap-4 flex-1">
        <p className="kicker text-sand-300">
          {t.pastBadge} · {city}
        </p>
        <h3 className="font-display text-2xl text-sand-50">{it.title}</h3>
        <p className="text-sand-300 uppercase tracking-[0.14em] text-[0.7rem]">{it.date}</p>
        {it.venue && <p className="text-sm text-sand-100/75">{it.venue}</p>}
        <p className="text-sand-100/80 text-sm leading-relaxed flex-1">{it.recap ?? it.description}</p>
        {it.recapCta && (
          <a
            href={it.recapCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.lightOutline} text-sm self-start mt-2`}
          >
            {it.recapCta.label}
            <ExternalArrow />
          </a>
        )}
      </div>
    </Reveal>
  );
}
