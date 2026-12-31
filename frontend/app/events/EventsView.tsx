"use client";

/**
 * app/events/EventsView.tsx — client body of /events.
 * Category + from-date filters over lib/events-sample.
 * The server wrapper (page.tsx) owns the metadata export.
 */

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { sampleEvents } from "@/lib/events-sample";

export default function EventsView() {
  const { t, isNepali } = useLanguage();
  const [category, setCategory] = useState("all");
  const [from, setFrom] = useState("");

  const shown = sampleEvents.filter(
    (e) => (category === "all" || e.category === category) && e.date >= from,
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-32">
      <h1 className="font-display text-3xl leading-tight text-wood sm:text-4xl">{t("events.title")}</h1>

      <div className="mt-6 flex flex-wrap gap-4">
        <label>
          {t("events.category")}{" "}
          <select className="border p-2" value={category}
            onChange={(e) => setCategory(e.target.value)}>
            {["all", "community", "health", "culture"].map((c) => (
              <option key={c} value={c}>{t(`events.${c}`)}</option>
            ))}
          </select>
        </label>
        <label>
          {t("events.from")}{" "}
          <input type="date" className="border p-2" value={from}
            onChange={(e) => setFrom(e.target.value)} />
        </label>
      </div>

      {shown.length === 0 && <p className="mt-6">{t("events.none")}</p>}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {shown.map((e) => (
          <li key={e.slug} className="rounded-lg border p-4">
            <h2 className="font-display text-lg leading-snug text-wood">
              <Link href={`/events/${e.slug}`} target="_blank" rel="noopener" className="underline">
                {isNepali ? e.title.ne : e.title.en}
              </Link>
            </h2>
            <p>{e.date} · {t(`events.${e.category}`)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
