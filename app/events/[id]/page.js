import Tag from "@/components/Tag";
import { notFound } from "next/navigation";

export default async function EventDetailsPage({ params }) {
  const response = await fetch(
    `https://qevent-backend.labs.crio.do/events/${encodeURIComponent(params.id)}`,
    { cache: "no-store" },
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch event: ${response.status}`);
  }

  const event = await response.json();

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-8">
      <img
        src={event.image}
        alt={event.name}
        className="mx-auto max-h-96 w-full max-w-2xl object-cover shadow-lg"
      />
      <section className="mt-4">
        <h1 className="text-4xl font-bold text-orange-400 max-sm:text-3xl">
          {event.name}
        </h1>
        <p>{event.location}</p>
        <p>{event.artist}</p>
        <p className="mt-4">
          {new Date(event.date).toDateString()} | {event.time}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <Tag key={tag} text={tag} />
          ))}
        </div>
        {event.description ? (
          <p className="mt-4">{event.description}</p>
        ) : null}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-2xl font-bold text-orange-400">
            {event.price > 0
              ? `$ ${event.price.toLocaleString()}`
              : "FREE"}
          </p>
          <button className="rounded-md bg-red-500 px-4 py-2 font-medium text-white hover:opacity-80">
            Buy Tickets
          </button>
        </div>
      </section>
    </main>
  );
}
