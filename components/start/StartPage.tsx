import { BookOpen, ChevronDown, Compass, Send, Wrench, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StepList } from "@/components/home/StepList";
import { TelegramButton } from "@/components/ui/TelegramButton";
import { getDictionary } from "@/content/dictionaries";
import { fromPrice, serviceKeys, type ServiceKey } from "@/content/pricing";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { telegramLink } from "@/site.config";
import { Quiz } from "./Quiz";

// Newest reel: change the link, public/start/ image and start.learn.videoTitle together.
const video = { href: "https://www.instagram.com/p/DhPu66eBd1L/", image: "/start/telegram.jpg" };

// Native <details name>: one open at a time, works without JS.
function Choice({ icon: Icon, title, cta, children }: { icon: LucideIcon; title: string; cta: string; children: React.ReactNode }) {
  return (
    <details name="start" data-cta={cta} className="group rounded-[24px] border border-gray/20 bg-white open:border-primary">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[24px] p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:p-7 [&::-webkit-details-marker]:hidden">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-light-gray text-primary group-open:bg-primary group-open:text-white">
          <Icon aria-hidden className="size-6" />
        </span>
        <h2 className="flex-1 text-balance text-xl font-semibold leading-snug tracking-[-0.02em] text-black md:text-2xl">{title}</h2>
        <ChevronDown aria-hidden className="size-5 shrink-0 text-gray transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-7 pt-1 md:px-7 md:pb-9">{children}</div>
    </details>
  );
}

export function StartPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const s = t.start!;
  const services = Object.fromEntries(
    serviceKeys.map((key) => [key, { title: t.services[key].title, line: t.services[key].line, price: fromPrice(key, t.nav.from), href: href(locale, key)! }]),
  ) as Record<ServiceKey, { title: string; line: string; price: string | null; href: string }>;

  return (
    <main className="flex-1 bg-light-gray px-5 pb-20 pt-10 md:px-8 md:pb-32 md:pt-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-black md:text-6xl">{s.title}</h1>
        <p className="mt-4 text-lg text-gray md:text-xl">{s.sub}</p>

        <div className="mt-8 grid gap-4 md:mt-12">
          <Choice icon={BookOpen} title={s.learn.title} cta="start_learn">
            <p className="text-[17px] leading-relaxed text-gray">{s.learn.text}</p>
            <a href={video.href} target="_blank" rel="noopener" className="group/v mt-5 flex items-center gap-5 rounded-2xl bg-light-gray p-3">
              <Image src={video.image} alt="" width={600} height={800} sizes="112px" className="w-28 rounded-xl" />
              <span>
                <span className="block text-lg font-semibold leading-snug text-black">{s.learn.videoTitle}</span>
                <span className="mt-2 block font-medium text-primary group-hover/v:underline">{s.learn.watch}</span>
              </span>
            </a>
            <p className="mb-5 mt-7 text-[17px] leading-relaxed text-black">{s.learn.question}</p>
            <TelegramButton label={s.learn.ask} text={s.learn.askText} />
          </Choice>

          <Choice icon={Wrench} title={s.order.title} cta="start_order">
            <StepList items={t.steps.items} />
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <TelegramButton label={t.steps.cta} text={s.order.telegramText} />
              <Link href={href(locale, "contact")!} className="text-primary underline-offset-4 hover:underline">{s.order.form}</Link>
            </div>
          </Choice>

          <Choice icon={Compass} title={s.unsure.title} cta="start_quiz">
            <Quiz t={s.unsure} services={services} />
            <noscript>
              <a href={telegramLink(t.hero.telegramText)} className="inline-flex items-center gap-2 text-primary underline">
                <Send aria-hidden className="size-4" />
                {t.steps.cta}
              </a>
            </noscript>
          </Choice>
        </div>
      </div>
    </main>
  );
}
