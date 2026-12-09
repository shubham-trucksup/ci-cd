"use client";

import { useState } from "react";
import { classCategories, classes } from "@/lib/data";
import ClassCard from "./ClassCard";

export default function ClassFilter() {
  const [active, setActive] = useState<(typeof classCategories)[number]>("All");
  const visible = active === "All" ? classes : classes.filter((c) => c.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {classCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === cat
                ? "bg-brand-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Showing {visible.length} {visible.length === 1 ? "class" : "classes"}
      </p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <ClassCard key={c.slug} item={c} />
        ))}
      </div>
    </div>
  );
}
