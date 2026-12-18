import type { Metadata } from "next";
import { AfterlifePage } from "../../components/pages/AfterlifePage";
import { afterlifeUi } from "../../content/afterlife";
import { SITE_URL } from "../../routes";

const t = afterlifeUi.ar;
export const metadata: Metadata = {
  title: t.pageTitle,
  description: t.pageDescription,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/ar/afterlife", languages: { en: "/afterlife", ar: "/ar/afterlife" } },
  openGraph: { title: t.pageTitle, description: t.pageDescription, url: `${SITE_URL}/ar/afterlife`, type: "article", locale: "ar" },
};

export default function Page() {
  return <AfterlifePage locale="ar" />;
}
