"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TelegramButton } from "@/components/ui/TelegramButton";
import type { Dictionary } from "@/content/dictionaries";
import type { ServiceKey } from "@/content/pricing";
import { track } from "@/lib/analytics";

type T = NonNullable<Dictionary["start"]>["unsure"];
type Service = { title: string; line: string; price: string | null; href: string };
const order = ["who", "need", "now"] as const;

// The "need" answer is the service key; the other two answers only go into the Telegram message.
export function Quiz({ t, services }: { t: T; services: Record<ServiceKey, Service> }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const step = answers.length;

  // The tapped button disappears, so move focus to the new question or result.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else heading.current?.focus();
  }, [step]);

  const back = (label: string, to: number) => (
    <button type="button" onClick={() => setAnswers(answers.slice(0, to))} className="mt-6 text-[15px] text-gray underline underline-offset-4 hover:text-black">
      {label}
    </button>
  );

  if (step < order.length) {
    const q = t.questions[order[step]];
    return (
      <div key={step} className="step-in">
        {step === 0 && <p className="mb-5 text-[17px] leading-relaxed text-gray">{t.text}</p>}
        <p className="font-mono text-sm text-gray">{t.progress.replace("{n}", String(step + 1))}</p>
        <h3 ref={heading} tabIndex={-1} className="mt-2 text-xl font-semibold text-black outline-none">{q.title}</h3>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {Object.entries(q.options).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setAnswers([...answers, key]);
                if (step === 2) track("start_quiz_done", { service: answers[1] });
              }}
              className="min-h-14 rounded-2xl border border-gray/25 px-5 py-3 text-left text-[17px] font-medium text-black transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {label}
            </button>
          ))}
        </div>
        {step > 0 && back(t.back, step - 1)}
      </div>
    );
  }

  const [who, need, now] = order.map((k, i) => (t.questions[k].options as Record<string, string>)[answers[i]]);
  const service = services[answers[1] as ServiceKey];
  const message = t.message.replace("{who}", who).replace("{need}", need).replace("{now}", now).replace("{service}", service.title);

  return (
    <div className="step-in">
      <p className="text-[15px] text-gray">{t.result}</p>
      <h3 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-black outline-none md:text-3xl">{service.title}</h3>
      {service.price && <p className="mt-2 font-mono text-primary">{service.price}</p>}
      <p className="mt-4 text-[17px] leading-relaxed text-gray">{service.line}</p>
      <p className="mb-5 mt-5 text-[17px] leading-relaxed text-black">{t.next}</p>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
        <TelegramButton label={t.send} text={message} />
        <Link href={service.href} className="text-primary underline-offset-4 hover:underline">{t.more}</Link>
      </div>
      {back(t.restart, 0)}
    </div>
  );
}
