import EventsList from "@/components/EventsList";

export default async function EventsPage() {
  const response = await fetch("https://qevent-backend.labs.crio.do/events", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.status}`);
  }

  const events = await response.json();

  return <EventsList events={events} />;
}
