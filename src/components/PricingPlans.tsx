"use client";

import Link from "next/link";
import { useState } from "react";
import { formatINR, plans } from "@/lib/data";
import Icon from "./Icon";

export default function PricingPlans() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <div className="flex justify-center">
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 text-sm font-medium">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={`rounded-full px-5 py-2 transition ${!yearly ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={`rounded-full px-5 py-2 transition ${yearly ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`}
          >
            Yearly <span className="ml-1 text-xs font-semibold text-emerald-600">Save 17%</span>
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-8 ${
              plan.highlighted
                ? "border-brand-600 bg-white shadow-xl ring-1 ring-brand-600"
                : "border-slate-200 bg-white shadow-sm"
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-white">
                Most Popular
              </span>
            )}
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
            <p className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold text-slate-900">
                {formatINR(yearly ? plan.yearly : plan.monthly)}
              </span>
              <span className="text-sm text-slate-500">/{yearly ? "year" : "month"}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={`mt-8 rounded-lg px-4 py-3 text-center text-sm font-semibold transition ${
                plan.highlighted
                  ? "bg-brand-600 text-white hover:bg-brand-700"
                  : "border border-slate-300 text-slate-800 hover:border-brand-600 hover:text-brand-700"
              }`}
            >
              Choose {plan.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
