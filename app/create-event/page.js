"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function CreateEventPage() {
  const router = useRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/events");
    }
  }, [router, status]);

  if (status !== "authenticated") {
    return null;
  }

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-8">
      <h1 className="text-4xl font-bold bg-gradient-to-br from-orange-400 to-teal-600 bg-clip-text text-transparent max-sm:text-3xl">
        Create Event
      </h1>
      <p className="mt-4">You are signed in and can create an event.</p>
    </main>
  );
}
