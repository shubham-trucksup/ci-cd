import Image from "next/image";
import type { Trainer } from "@/lib/data";

export default function TrainerCard({ trainer, detailed = false }: { trainer: Trainer; detailed?: boolean }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-[4/5]">
        <Image
          src={trainer.image}
          alt={trainer.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{trainer.name}</h3>
        <p className="text-sm font-medium text-brand-600">{trainer.role}</p>
        {detailed && (
          <>
            <p className="mt-3 text-sm leading-6 text-slate-600">{trainer.bio}</p>
            <p className="mt-3 text-xs font-medium text-slate-500">Experience: {trainer.experience}</p>
          </>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {trainer.specialties.map((s) => (
            <span key={s} className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
