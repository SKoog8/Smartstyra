import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import WatchAction from "../WatchAction";

export const metadata: Metadata = { title: "Avsluta bevakningen", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id = "" } = await searchParams;
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Laddvakten" title="Avsluta bevakningen">
        Tryck på knappen för att avsluta. Bevakningen och din e-post för den raderas direkt.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <WatchAction id={id.slice(0, 60)} action="avsluta" />
      </main>
      <Footer />
    </div>
  );
}
