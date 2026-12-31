"use client";

/**
 * app/my-events/MyEventsView.tsx — client body of /my-events.
 * Participation history (feature 17), sample data only:
 * pretend the user registered for the first two events.
 */

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { sampleEvents } from "@/lib/events-sample";

const mine = sampleEvents.slice(0, 2).map((e, i) => ({
  ...e,
  when: i === 0 ? "upcoming" : "past",
}));

export default function MyEventsView() {
  const { t, isNepali } = useLanguage();

  return (
    <main className="mx-auto max-w-3xl px-4 py-32">
      <h1 className="font-display text-3xl leading-tight text-wood sm:text-4xl">{t("myEvents.title")}</h1>
      {["upcoming", "past"].map((group) => {
        const list = mine.filter((e) => e.when === group);
        return (
          <section key={group} className="mt-8">
            <h2 className="font-display text-xl leading-snug text-wood">{t(`myEvents.${group}`)}</h2>
            {list.length === 0 && <p>{t("myEvents.none")}</p>}
            {list.map((e) => (
              <Link key={e.slug} href={`/events/${e.slug}`}
                className="mt-3 block rounded-lg border p-4">
                {isNepali ? e.title.ne : e.title.en} · {e.date}
              </Link>
            ))}
          </section>
        );
      })}
    </main>
  );
}
