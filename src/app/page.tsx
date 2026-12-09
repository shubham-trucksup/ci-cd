import Image from "next/image";
import Link from "next/link";
import ClassCard from "@/components/ClassCard";
import Icon, { type IconName } from "@/components/Icon";
import PricingPlans from "@/components/PricingPlans";
import SectionHeading from "@/components/SectionHeading";
import TrainerCard from "@/components/TrainerCard";
import {
  aboutImage,
  classes,
  ctaImage,
  features,
  gallery,
  heroImage,
  stats,
  testimonials,
  trainers,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" /> Free 3-day trial pass
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Build the strongest <span className="text-brand-600">version</span> of yourself.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Expert coaching, world-class equipment and 45+ weekly classes — all under one roof.
              Whether you&apos;re just starting or chasing a new PR, we&apos;ll get you there.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                Start Your Journey <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link
                href="/classes"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-700"
              >
                Explore Classes
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {testimonials.map((t) => (
                  <Image
                    key={t.name}
                    src={t.image}
                    alt={t.name}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-accent-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600">
                  Loved by <span className="font-semibold text-slate-900">12,000+</span> members
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl lg:aspect-[5/6]">
              <Image
                src={heroImage}
                alt="Members training in the gym"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:-left-8">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Today&apos;s classes</p>
              <p className="mt-1 font-display text-2xl font-bold text-slate-900">14 sessions</p>
              <p className="text-xs text-emerald-600">6 spots left in HIIT Burn</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold text-brand-600">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About / Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={aboutImage}
              alt="Gym interior"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why IronPeak"
              title="Everything you need to reach your goals"
              description="We combine science-backed programming with a welcoming community, so every visit moves you forward."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="rounded-xl border border-slate-200 p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon name={f.icon as IconName} />
                  </span>
                  <h3 className="mt-4 font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Classes */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Our Programs"
              title="Popular classes this week"
              description="From heavy lifting to mindful flow — find the class that fits your goals."
            />
            <Link href="/classes" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
              View all classes <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {classes.slice(0, 6).map((c) => (
              <ClassCard key={c.slug} item={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet the Team"
          title="Coached by certified experts"
          description="Our trainers bring decades of combined experience across strength, conditioning, combat and wellness."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.slice(0, 4).map((t) => (
            <TrainerCard key={t.name} trainer={t} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/trainers" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
            Meet all trainers <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Membership"
            title="Simple, transparent pricing"
            description="No hidden fees. Cancel or freeze anytime on eligible plans."
          />
          <div className="mt-10">
            <PricingPlans />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Testimonials" title="Real members. Real results." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-7 text-slate-700">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Image src={t.image} alt={t.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((src, i) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src={src}
                alt={`Gym gallery ${i + 1}`}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden">
        <Image src={ctaImage} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-brand-950/80" />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Your first 3 days are on us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
            Get a guided tour, a fitness assessment and unlimited access to group classes. No commitment required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-sm transition hover:bg-brand-50"
            >
              Claim Free Pass
            </Link>
            <Link
              href="/schedule"
              className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Schedule
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
