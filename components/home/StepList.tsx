import { TornSheet } from "@/components/ui/Torn";
import type { Dictionary } from "@/content/dictionaries";

export function StepList({ items }: { items: Dictionary["steps"]["items"] }) {
  return (
    <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="relative isolate inline-grid h-14 w-16 -rotate-3 place-items-center text-2xl font-extrabold text-black">
            <TornSheet seed={i * 5 + 20} color="bg-accent" sides="tb" points={12} />
            {i + 1}
          </span>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-black md:text-2xl">{s.title}</h3>
          <p className="mt-2 text-pretty text-[17px] leading-relaxed text-gray">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
