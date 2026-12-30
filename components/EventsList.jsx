"use client";

import { useSearchParams } from "next/navigation";
import EventCard from "@/components/EventCard";

const EventsList = ({ events }) => {
  const searchParams = useSearchParams();
  const artist = searchParams.get("artist");
  const tag = searchParams.get("tag");
  const displayedEvents = events.filter(
    (eventData) =>
      (!artist || eventData.artist === artist) &&
      (!tag || eventData.tags.includes(tag)),
  );

  return (
    <main className="p-4">
      <h1 className="mx-4 text-4xl font-bold bg-gradient-to-br from-orange-400 to-teal-600 bg-clip-text text-transparent max-sm:text-3xl">
        Explore Events
      </h1>
      <div
        className={`mt-8 mb-32 ${
          displayedEvents.length === 1
            ? "flex justify-center"
            : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {displayedEvents.map((eventData) => (
          <EventCard key={eventData.id} eventData={eventData} compact />
        ))}
      </div>
    </main>
  );
};

export default EventsList;
