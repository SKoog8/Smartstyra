import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import WatchAction from "../WatchAction";

export const metadata: Metadata = { title: "Bekräfta din bevakning", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id = "" } = await searchParams;
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Laddvakten" title="Bekräfta din bevakning">
        Tryck på knappen för att starta bevakningen. Vi mejlar dig de nätter då hela laddningen ryms inom din budget.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <WatchAction id={id.slice(0, 60)} action="bekrafta" />
      </main>
      <Footer />
    </div>
  );
}
