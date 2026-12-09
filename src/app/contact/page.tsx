import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { site, unsplash } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const contacts = [
    { icon: "pin" as const, label: "Visit us", value: site.address },
    { icon: "phone" as const, label: "Call us", value: site.phone },
    { icon: "mail" as const, label: "Email us", value: site.email },
  ];

  return (
    <>
      <PageHeader
        title="Get in Touch"
        description="Book a free trial, ask about memberships or schedule a tour of the facility."
        image={unsplash("1517836357463-d25dfeac3438", 1800)}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-6 lg:col-span-2">
          {contacts.map((c) => (
            <div key={c.label} className="flex gap-4 rounded-xl border border-slate-200 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                <Icon name={c.icon} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">{c.label}</p>
                <p className="mt-1 text-sm text-slate-600">{c.value}</p>
              </div>
            </div>
          ))}
          <div className="rounded-xl border border-slate-200 p-5">
            <p className="text-sm font-semibold text-slate-900">Opening hours</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {site.hours.map((h) => (
                <li key={h.days} className="flex justify-between">
                  <span>{h.days}</span>
                  <span className="font-medium text-slate-800">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
