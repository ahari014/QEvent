import ArtistCard from "@/components/ArtistCard";

export default async function ArtistsPage() {
  const response = await fetch("https://qevent-backend.labs.crio.do/artists", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch artists: ${response.status}`);
  }

  const artists = await response.json();

  return (
    <main className="p-4">
      <h1 className="mx-4 text-4xl font-bold bg-gradient-to-br from-orange-400 to-teal-600 bg-clip-text text-transparent max-sm:text-3xl">
        Explore Artists
      </h1>
      <div className="mt-8 mb-32 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {artists.map((artistData) => (
          <ArtistCard key={artistData.name} artistData={artistData} />
        ))}
      </div>
    </main>
  );
}
