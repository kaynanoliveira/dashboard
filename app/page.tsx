import ChartOverview from "@/components/chart";
import Hero from "@/components/hero";
import Sales from "@/components/sales";

export default function Home() {
  return (
    <main className="sm:ml-14 p-4">
      <Hero />
      <section className="mt-4 flex flex-col md:flex-row gap-4">
        <ChartOverview />
        <Sales />
      </section>
    </main>
  );
}
