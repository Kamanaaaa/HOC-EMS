"use client";

import { useLanguage } from "@/i18n/LanguageContext";

const FIELDS = {
  signup: ["name", "email", "password", "confirm"],
  forgot: ["email"],
  reset: ["password", "confirm"],
};

export default function AccountForm({ kind }: { kind: keyof typeof FIELDS }) {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-md px-5 pb-12 pt-32">
      <h1 className="text-3xl font-semibold">{t(`accountForms.${kind}`)}</h1>
      {FIELDS[kind].map((f) => (
        <label key={f} className="mt-4 block">
          {t(`accountForms.${f}`)}
          <input
            type={f === "name" ? "text" : f === "email" ? "email" : "password"}
            className="mt-1 min-h-[52px] w-full rounded-xl border-2 px-4"
          />
        </label>
      ))}
      <button disabled className="mt-6 w-full rounded-full bg-brick py-3 text-cream opacity-60">
        {t(`accountForms.${kind}`)}
      </button>
      <p className="mt-3 text-center">{t("accountForms.soon")}</p>
    </main>
  );
}
