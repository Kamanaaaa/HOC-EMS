"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function RegisterForm({ price }: { price: number }) {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);

  if (price > 0) return <p>Rs. {price}. {t("register.paid")}</p>;

  return (
    <form className="space-y-4"
      onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <h2 className="text-xl font-semibold">
        {t("register.title")} ({t("register.free")})
      </h2>
      {["name", "email", "phone"].map((f) => (
        <label key={f} className="block">
          {t(`register.${f}`)}
          <input required
            type={f === "email" ? "email" : f === "phone" ? "tel" : "text"}
            className="mt-1 min-h-[52px] w-full rounded-xl border-2 px-4" />
        </label>
      ))}
      <label className="flex gap-2">
        <input type="checkbox" required /> {t("register.consent")}
      </label>
      <button className="rounded-full bg-brick px-8 py-3 text-cream">
        {t("register.title")}
      </button>
      {done && <p role="status">{t("register.done")}</p>}
    </form>
  );
}
