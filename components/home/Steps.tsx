import { TelegramButton } from "@/components/ui/TelegramButton";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { StepList } from "./StepList";

export function Steps({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section data-cta="steps" className="bg-light-gray px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gray">{t.steps.eyebrow}</p>
        <h2 className="mb-12 mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-black md:mb-16 md:text-5xl">{t.steps.title}</h2>
        <StepList items={t.steps.items} />
        <div className="mt-12">
          <TelegramButton label={t.steps.cta} text={t.hero.telegramText} />
        </div>
      </div>
    </section>
  );
}
