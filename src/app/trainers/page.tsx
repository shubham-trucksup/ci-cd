import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TrainerCard from "@/components/TrainerCard";
import { trainers, unsplash } from "@/lib/data";

export const metadata: Metadata = { title: "Trainers" };

export default function TrainersPage() {
  return (
    <>
      <PageHeader
        title="Our Trainers"
        description="Certified coaches who build programs around you — not the other way around."
        image={unsplash("1581009146145-b5ef050c2e1e", 1800)}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((t) => (
            <TrainerCard key={t.name} trainer={t} detailed />
          ))}
        </div>
      </section>
    </>
  );
}
