"use client";

/**
 * app/events/[slug]/EventView.tsx — one event, opened from /events in a new tab.
 * Left column: photo first, then title, date, place and description.
 * Right column: the registration form (stacks under the details on small screens).
 */

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import type { sampleEvents } from "@/lib/events-sample";
import RegisterForm from "./RegisterForm";

export default function EventView({ event }: { event: (typeof sampleEvents)[number] }) {
  const { isNepali } = useLanguage();
  const lang = isNepali ? "ne" : "en";

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {/* Left: photo, then the details under it. */}
        <article>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-wood">
            <Image
              src={event.image}
              alt={event.title.en}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          <h1 className="font-display mt-5 text-3xl leading-tight text-wood sm:text-4xl">{event.title[lang]}</h1>
          <p className="mt-2 text-wood/70">{event.date} · {event.place[lang]}</p>
          <p className="mt-6 leading-relaxed text-wood/90">{event.about[lang]}</p>
        </article>

        {/* Right: registration. */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-cream p-5 shadow-sm">
            <RegisterForm key={event.slug} price={event.price} />
          </div>
        </aside>
      </div>
    </main>
  );
}
