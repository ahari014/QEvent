import Tag from "@/components/Tag";

export default async function TagsPage() {
  const response = await fetch("https://qevent-backend.labs.crio.do/tags", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch tags: ${response.status}`);
  }

  const tags = await response.json();

  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center p-8">
      <div className="flex max-w-5xl flex-wrap justify-center gap-2">
        {tags.map((tag) => (
          <Tag key={tag.id} text={tag.name} />
        ))}
      </div>
    </main>
  );
}
