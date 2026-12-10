import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import ReviewComment from "@/components/ReviewComment";
import { UUID, commentsEnabled, getComment, validSignature } from "@/lib/comments";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Granska kommentar", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<{ id?: string; sig?: string }> };

// Öppnas från mejlet som skickas när någon har kommenterat. Bara den som har länken kan granska.
export default async function Page({ searchParams }: Props) {
  const { id = "", sig = "" } = await searchParams;
  const valid = commentsEnabled && UUID.test(id) && validSignature(id, sig);
  const comment = valid ? await getComment(id).catch(() => null) : null;

  return (
    <ArticlePage title="Granska kommentar" subtitle="Godkänn kommentaren, svara på den eller ta bort den." path="/kommentarer/granska">
      {!valid ? (
        <p>Länken är ogiltig.</p>
      ) : !comment ? (
        <p>Kommentaren finns inte längre. Den kan redan ha tagits bort.</p>
      ) : (
        <ReviewComment id={id} sig={sig} comment={comment} />
      )}
    </ArticlePage>
  );
}
