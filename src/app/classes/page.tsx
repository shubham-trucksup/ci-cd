import type { Metadata } from "next";
import ClassFilter from "@/components/ClassFilter";
import PageHeader from "@/components/PageHeader";
import { unsplash } from "@/lib/data";

export const metadata: Metadata = { title: "Classes" };

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        title="Group Classes"
        description="45+ coach-led sessions every week across strength, cardio, combat and mind & body."
        image={unsplash("1599058917212-d750089bc07e", 1800)}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ClassFilter />
      </section>
    </>
  );
}
