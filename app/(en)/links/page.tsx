import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "../../content";
import { ExternalArrow, Mark, SocialIcon } from "../../components/primitives";
import { SITE_URL } from "../../routes";

// QR-code landing page. A printed QR code can only hold one URL, so it points
// here and this page fans out to the exhibition guide, Instagram and the
// website. Shown at the Cairo exhibition, where we cannot solicit donations,
// so there is no Donate button: artwork sales go through the artists.
// Kept out of search results and the sitemap: people arrive by scanning.
export const metadata: Metadata = {
  title: "Links | Returning Sands",
  description: "The Returning Sands: An Afterlife exhibition guide, our Instagram, and the Returning Sands website.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/links" },
  robots: { index: false, follow: false },
};

const BASE =
  "inline-flex w-full flex-col items-center justify-center gap-0.5 border-ink font-mono tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nile-800";

// The exhibition guide is the primary action, with a hard ink "printed
// stamp" shadow that settles when pressed.
const PRIMARY = `${BASE} min-h-[72px] border-2 bg-ochre-500 px-5 py-4 text-lg font-bold uppercase text-sand-50 shadow-[5px_5px_0_var(--ink)] transition-[transform,box-shadow] hover:bg-ochre-600 active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_var(--ink)]`;

const SECONDARY = `${BASE} min-h-[60px] border bg-transparent px-5 py-3 text-base text-ink hover:bg-sand-100`;

const EMAIL = "info@returningsands.org";

export default function Page() {
  const t = getContent("en");
  const instagram = t.social.networks.find((n) => n.network === "instagram");

  return (
    <main className="flex flex-1 items-start justify-center px-5 py-12 sm:py-20">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <Mark tone="black" height={160} priority className="-rotate-3" />
        <h1 className="sr-only">{t.brand.name}</h1>
        <p className="mt-6 text-lg leading-relaxed text-nile-700">Protecting Sudan&apos;s cultural heritage</p>
        <p lang="ar" dir="rtl" className="text-lg leading-relaxed text-nile-700">حماية التراث الثقافي السوداني</p>

        <div className="mt-10 w-full">
          <Link href="/afterlife" className={PRIMARY}>
            <span>Exhibition guide</span>
            <span lang="ar" dir="rtl" className="text-base font-normal normal-case">دليل المعرض</span>
          </Link>
          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ink/70">
            Returning Sands: An Afterlife · Essay, artists, artworks
          </p>
        </div>

        <ul className="mt-8 flex w-full list-none flex-col gap-4 p-0">
          <li>
            <Link href="/afterlife#works" className={SECONDARY}>
              <span>Artworks and prices</span>
              <span lang="ar" dir="rtl" className="text-sm">الأعمال والأسعار</span>
            </Link>
          </li>
          <li>
            <Link href="/ar/afterlife" className={SECONDARY}>
              <span lang="ar" dir="rtl">دليل المعرض بالعربية</span>
              <span className="text-sm">Guide in Arabic</span>
            </Link>
          </li>
          {instagram && (
            <li>
              <a href={instagram.href} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
                <span className="inline-flex items-center gap-2">
                  <SocialIcon name="instagram" />
                  Instagram
                  <ExternalArrow />
                </span>
              </a>
            </li>
          )}
          <li>
            <Link href="/" className={SECONDARY}>
              <span>Visit our website</span>
              <span lang="ar" dir="rtl" className="text-sm">زوروا موقعنا</span>
            </Link>
          </li>
        </ul>

        <div className="mt-10 w-full rounded-xl border-2 border-ink bg-sand-100 p-5 text-sm leading-relaxed">
          <p>All artwork sales, and any donations to the artists, are arranged directly with the artists themselves.</p>
          <p className="mt-2">
            For more details, email{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold underline underline-offset-4">{EMAIL}</a>.
          </p>
          <div lang="ar" dir="rtl" className="mt-4 border-t border-ink/15 pt-4">
            <p>تتم جميع مبيعات الأعمال الفنية، وأي تبرعات للفنانين، مباشرةً مع الفنانين أنفسهم.</p>
            <p className="mt-2">
              للمزيد من التفاصيل، راسلونا على{" "}
              <a href={`mailto:${EMAIL}`} dir="ltr" className="font-semibold underline underline-offset-4">{EMAIL}</a>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
