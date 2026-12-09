import Image from "next/image";
import type { GymClass } from "@/lib/data";
import Icon from "./Icon";

export default function ClassCard({ item }: { item: GymClass }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
          {item.category}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {item.level}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Icon name="clock" className="h-4 w-4 text-brand-600" /> {item.duration} min
          </span>
          <span className="flex items-center gap-1">
            <Icon name="flame" className="h-4 w-4 text-accent-500" /> {item.calories} kcal
          </span>
          <span className="ml-auto font-medium text-slate-700">with {item.coach}</span>
        </div>
      </div>
    </article>
  );
}
