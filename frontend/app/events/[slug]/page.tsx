import { Suspense } from "react";
import { notFound } from "next/navigation";
import { sampleEvents } from "@/lib/events-sample";
import EventView from "./EventView";

export function generateStaticParams() {
  return sampleEvents.map((e) => ({ slug: e.slug }));
}

export default function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <EventContent params={params} />
    </Suspense>
  );
}

async function EventContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = sampleEvents.find((e) => e.slug === slug);
  if (!event) notFound();
  return <EventView event={event} />;
}
