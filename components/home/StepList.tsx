import type { Dictionary } from "@/content/dictionaries";

export function StepList({ items }: { items: Dictionary["steps"]["items"] }) {
  return (
    <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
      {items.map((s, i) => (
        <li key={s.title} className="border-t-2 border-primary pt-5">
          <span className="font-mono text-sm text-gray">{i + 1}</span>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-black md:text-2xl">{s.title}</h3>
          <p className="mt-2 text-pretty text-[17px] leading-relaxed text-gray">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
