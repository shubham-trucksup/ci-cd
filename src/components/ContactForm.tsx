"use client";

import { useState } from "react";
import { plans } from "@/lib/data";
import Icon from "./Icon";

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-600 text-white">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-xl font-semibold">Thanks! We&apos;ll be in touch.</h3>
        <p className="mt-2 text-sm text-slate-600">
          A member of our team will call you within 24 hours to schedule your free trial.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Full name
          <input required name="name" className={inputClass} placeholder="Rahul Sharma" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Phone
          <input required name="phone" type="tel" className={inputClass} placeholder="+91 90000 00000" />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">
        Email
        <input required name="email" type="email" className={inputClass} placeholder="you@example.com" />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Interested plan
        <select name="plan" className={inputClass} defaultValue="Pro">
          {plans.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
          <option>Just a free trial</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Message
        <textarea name="message" rows={4} className={inputClass} placeholder="Tell us about your fitness goals..." />
      </label>
      <button
        type="submit"
        className="w-full rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
      >
        Book My Free Trial
      </button>
    </form>
  );
}
