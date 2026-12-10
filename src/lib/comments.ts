// Kommentarer under guiderna. Sparas i Postgres (DATABASE_URL, t.ex. Neon via Vercel Marketplace).
// Varje kommentar granskas innan den visas: ägaren får ett mejl med en länk till /kommentarer/granska.
// Saknas DATABASE_URL eller COMMENTS_SECRET är funktionen avstängd och inget visas på sajten.
import { createHmac, timingSafeEqual } from "node:crypto";
import postgres from "postgres";
import { unstable_cache, revalidateTag } from "next/cache";

const DATABASE_URL = process.env.DATABASE_URL ?? "";
const SECRET = process.env.COMMENTS_SECRET ?? "";

export const commentsEnabled = Boolean(DATABASE_URL && SECRET);

export type Comment = {
  id: string;
  path: string;
  parentId: string | null;
  name: string;
  body: string;
  isOwner: boolean;
  status: "pending" | "approved";
  createdAt: string;
};

let client: postgres.Sql | null = null;
let ready: Promise<unknown> | null = null;

// Tabellen skapas automatiskt första gången, så att det räcker att lägga in DATABASE_URL.
async function db() {
  if (!client) {
    client = postgres(DATABASE_URL, { max: 1, idle_timeout: 20, connect_timeout: 10, prepare: false });
    ready = client`
      CREATE TABLE IF NOT EXISTS comments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        path text NOT NULL,
        parent_id uuid REFERENCES comments(id) ON DELETE CASCADE,
        name text NOT NULL,
        body text NOT NULL,
        is_owner boolean NOT NULL DEFAULT false,
        status text NOT NULL DEFAULT 'pending',
        created_at timestamptz NOT NULL DEFAULT now()
      )`.then(() => client!`CREATE INDEX IF NOT EXISTS comments_path_idx ON comments (path, status, created_at)`);
    ready.catch(() => {
      client = null;
      ready = null;
    });
  }
  await ready;
  return client!;
}

type Row = {
  id: string;
  path: string;
  parent_id: string | null;
  name: string;
  body: string;
  is_owner: boolean;
  status: Comment["status"];
  created_at: Date;
};

const toComment = (r: Row): Comment => ({
  id: r.id,
  path: r.path,
  parentId: r.parent_id,
  name: r.name,
  body: r.body,
  isOwner: r.is_owner,
  status: r.status,
  createdAt: new Date(r.created_at).toISOString(),
});

const tag = (path: string) => `comments:${path}`;

/** Godkända kommentarer för en sida, äldst först. Sidan byggs statiskt och uppdateras när något godkänns. */
export function approvedComments(path: string): Promise<Comment[]> {
  if (!commentsEnabled) return Promise.resolve([]);
  return unstable_cache(
    async () => {
      try {
        const sql = await db();
        const rows = await sql<Row[]>`
          SELECT * FROM comments WHERE path = ${path} AND status = 'approved' ORDER BY created_at`;
        return rows.map(toComment);
      } catch (err) {
        console.error("Kunde inte läsa kommentarer:", err);
        return [];
      }
    },
    ["comments", path],
    { tags: [tag(path)], revalidate: 3600 },
  )();
}

export async function addComment(c: { path: string; name: string; body: string }): Promise<Comment> {
  const sql = await db();
  const [row] = await sql<Row[]>`
    INSERT INTO comments (path, name, body) VALUES (${c.path}, ${c.name}, ${c.body}) RETURNING *`;
  return toComment(row);
}

export async function getComment(id: string): Promise<Comment | null> {
  const sql = await db();
  const [row] = await sql<Row[]>`SELECT * FROM comments WHERE id = ${id}`;
  return row ? toComment(row) : null;
}

export async function approveComment(id: string, reply?: string): Promise<Comment | null> {
  const sql = await db();
  const [row] = await sql<Row[]>`UPDATE comments SET status = 'approved' WHERE id = ${id} RETURNING *`;
  if (!row) return null;
  if (reply) {
    await sql`
      INSERT INTO comments (path, parent_id, name, body, is_owner, status)
      VALUES (${row.path}, ${id}, ${OWNER_REPLY_NAME}, ${reply}, true, 'approved')`;
  }
  revalidateTag(tag(row.path));
  return toComment(row);
}

export async function deleteComment(id: string): Promise<Comment | null> {
  const sql = await db();
  const [row] = await sql<Row[]>`DELETE FROM comments WHERE id = ${id} RETURNING *`;
  if (row) revalidateTag(tag(row.path));
  return row ? toComment(row) : null;
}

/** Namnet som visas på ägarens svar. */
export const OWNER_REPLY_NAME = "Martin, Smartstyra";

// Granskningslänken i mejlet är signerad, så att bara den som har mejlet kan godkänna eller ta bort.
export const signId = (id: string) => createHmac("sha256", SECRET).update(`comment:${id}`).digest("hex");

export function validSignature(id: string, sig: string): boolean {
  if (!SECRET || !/^[0-9a-f]{64}$/.test(sig)) return false;
  return timingSafeEqual(Buffer.from(signId(id), "hex"), Buffer.from(sig, "hex"));
}

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
