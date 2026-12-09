import Link from "next/link";
import { navLinks, site } from "@/lib/data";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white">
              <Icon name="dumbbell" />
            </span>
            <span className="font-display text-lg font-bold text-slate-900">{site.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
            {site.tagline} A premium training facility with expert coaches, modern equipment and a
            community that keeps you coming back.
          </p>
          <div className="mt-5 space-y-2 text-sm text-slate-600">
            <p className="flex items-center gap-2">
              <Icon name="pin" className="h-4 w-4 text-brand-600" /> {site.address}
            </p>
            <p className="flex items-center gap-2">
              <Icon name="phone" className="h-4 w-4 text-brand-600" /> {site.phone}
            </p>
            <p className="flex items-center gap-2">
              <Icon name="mail" className="h-4 w-4 text-brand-600" /> {site.email}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-600 hover:text-brand-700">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Opening Hours</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="font-medium text-slate-800">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          © 2026 {site.name}. All rights reserved. Demo website with dummy data.
        </p>
      </div>
    </footer>
  );
}
