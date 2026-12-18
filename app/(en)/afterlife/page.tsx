import type { Metadata } from "next";
import { AfterlifePage } from "../../components/pages/AfterlifePage";
import { afterlifeUi } from "../../content/afterlife";
import { SITE_URL } from "../../routes";

const t = afterlifeUi.en;
export const metadata: Metadata = {
  title: t.pageTitle,
  description: t.pageDescription,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/afterlife", languages: { en: "/afterlife", ar: "/ar/afterlife" } },
  openGraph: { title: t.pageTitle, description: t.pageDescription, url: `${SITE_URL}/afterlife`, type: "article" },
};

export default function Page() {
  return <AfterlifePage locale="en" />;
}
