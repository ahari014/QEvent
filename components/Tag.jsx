"use client";

import { useRouter } from "next/navigation";

const Tag = ({ text, clickable = true }) => {
  const router = useRouter();
  const className =
    "bg-gradient-to-r from-orange-400 to-teal-600 text-white rounded-2xl w-fit px-3 py-1 text-center font-bold";

  if (!clickable) {
    return <span className={className}># {text}</span>;
  }

  return (
    <button
      type="button"
      onClick={() => router.push(`/events?tag=${encodeURIComponent(text)}`)}
      className={`${className} hover:scale-110`}
    >
      # {text}
    </button>
  );
};

export default Tag;
