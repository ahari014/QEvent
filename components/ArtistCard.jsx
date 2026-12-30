"use client";

import { useRouter } from "next/navigation";

const ArtistCard = ({ artistData }) => {
  const router = useRouter();

  return (
    <div className="hover-inverse group h-fit flex w-full min-w-0 text-center justify-center transform transition-transform duration-400 hover:scale-105 hover:bg-gradient-to-r hover:from-orange-200 hover:to-white text-dark border-slate-400 border rounded-md px-3 py-2.5">
      <div>
        <img
          className="w-16 h-16 mb-3 group-hover:filter-none rounded-full shadow-lg m-auto sm:w-24 sm:h-24"
          src={artistData.image}
          alt={`${artistData.name} image`}
        />
        <p className="text-xs sm:text-sm">{artistData.location}</p>
        <h2 className="text-base font-bold sm:text-lg">{artistData.name}</h2>
        <p className="text-xs sm:text-sm">{artistData.description}</p>
        <div className="mt-4">
          <h3 className="text-sm sm:text-base">{artistData.artist}</h3>
        </div>
        <button
          onClick={() =>
            router.push(`/events?artist=${encodeURIComponent(artistData.name)}`)
          }
          className="mt-2 bg-gradient-to-r from-orange-400 to-teal-600 text-white px-3 py-1 rounded-md text-xs font-medium hover:opacity-70 sm:text-sm"
        >
          View Events
        </button>
      </div>
    </div>
  );
};

export default ArtistCard;
