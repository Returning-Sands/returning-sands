import { EventsPage } from "../../components/pages/EventsPage";
import { getContent } from "../../content";
import { buildMetadata } from "../../shell";

export const metadata = buildMetadata("ar", "/events");
// Re-render hourly so finished events move to "Past events" on their own.
export const revalidate = 3600;

export default function ArabicEvents() {
  return <EventsPage t={getContent("ar")} locale="ar" />;
}
