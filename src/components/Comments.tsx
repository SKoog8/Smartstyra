import CommentForm from "./CommentForm";
import { approvedComments, commentsEnabled, type Comment } from "@/lib/comments";

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });

function Item({ c, replies }: { c: Comment; replies: Comment[] }) {
  return (
    <li className="bg-white rounded-3xl border-2 border-ink/10 p-5">
      <p className="text-sm">
        <span className="font-semibold text-ink">{c.name}</span>
        <span className="text-ink/50"> · <time dateTime={c.createdAt}>{formatDate(c.createdAt)}</time></span>
      </p>
      <p className="mt-2 whitespace-pre-line text-ink/80 leading-relaxed">{c.body}</p>
      {replies.length > 0 && (
        <ul className="mt-4 space-y-3 border-l-4 border-leaf pl-4">
          {replies.map((r) => (
            <li key={r.id}>
              <p className="text-sm">
                <span className="font-semibold text-leaf-dark">{r.name}</span>
                <span className="text-ink/50"> · <time dateTime={r.createdAt}>{formatDate(r.createdAt)}</time></span>
              </p>
              <p className="mt-1 whitespace-pre-line text-ink/80 leading-relaxed">{r.body}</p>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

// Kommentarer under en guide. Visas bara när DATABASE_URL och COMMENTS_SECRET är ifyllda.
export default async function Comments({ path }: { path: string }) {
  if (!commentsEnabled) return null;
  const all = await approvedComments(path);
  const top = all.filter((c) => !c.parentId);

  return (
    <section id="kommentarer" className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-12">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">
        Kommentarer{top.length > 0 && <span className="text-ink/40"> ({top.length})</span>}
      </h2>
      <p className="text-ink/70 mb-6">
        {top.length === 0
          ? "Inga kommentarer ännu. Har du en fråga eller egna erfarenheter? Skriv gärna!"
          : "Frågor och erfarenheter från andra läsare."}
      </p>
      {top.length > 0 && (
        <ul className="space-y-4 mb-8">
          {top.map((c) => (
            <Item key={c.id} c={c} replies={all.filter((r) => r.parentId === c.id)} />
          ))}
        </ul>
      )}
      <CommentForm path={path} />
    </section>
  );
}
