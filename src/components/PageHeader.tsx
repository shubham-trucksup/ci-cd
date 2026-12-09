import Image from "next/image";

export default function PageHeader({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950/85 via-zinc-900/60 to-zinc-900/20" />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <span className="mb-5 block h-1 w-14 rounded-full bg-brand-400" />
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-200">{description}</p>
      </div>
    </section>
  );
}
