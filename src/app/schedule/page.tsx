import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ScheduleTabs from "@/components/ScheduleTabs";
import { unsplash } from "@/lib/data";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        title="Weekly Schedule"
        description="Plan your week. Pick a day to see every class, coach and studio."
        image={unsplash("1518611012118-696072aa579a", 1800)}
      />
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <ScheduleTabs />
      </section>
    </>
  );
}
