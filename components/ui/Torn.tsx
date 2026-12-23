// Torn-paper pieces: the Instagram look (kit: nexura-smm/instagram/reels/05-telegram-tekin/work/kit.js).
// Outline is a CSS polygon: % along the edge, px into it, so one shape fits any size. Seeded, so server and client match.
function tornClip(seed: number, sides: string, inset: number, points: number) {
  let s = seed * 9301 + 49297;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const edge = (side: string, n: number, at: (along: string, depth: string) => string) => {
    const phase = rand() * 6;
    return Array.from({ length: n + 1 }, (_, i) => {
      const depth = sides.includes(side) ? inset + (Math.sin(i * 0.5 + phase) + 1) * 1.5 + rand() * 3 : 0;
      return at(`${((i / n) * 100).toFixed(1)}%`, `${depth.toFixed(1)}px`);
    });
  };
  return `polygon(${[
    ...edge("t", points, (a, d) => `${a} ${d}`),
    ...edge("r", 10, (a, d) => `calc(100% - ${d}) ${a}`),
    ...edge("b", points, (a, d) => `calc(100% - ${a}) calc(100% - ${d})`),
    ...edge("l", 10, (a, d) => `${d} calc(100% - ${a})`),
  ].join(",")})`;
}

// Fills its positioned, isolated parent: white fibre rim, then the coloured sheet. `sides` = torn edges (t r b l).
export function TornSheet({ seed, color, sides = "trbl", points = 40, className = "inset-0" }: { seed: number; color: string; sides?: string; points?: number; className?: string }) {
  return (
    <span aria-hidden className={`absolute -z-10 drop-shadow-md ${className}`}>
      <span className="paper absolute inset-0 bg-white" style={{ clipPath: tornClip(seed, sides, 0, points) }} />
      <span className={`paper absolute inset-0 ${color}`} style={{ clipPath: tornClip(seed + 1, sides, 4, points) }} />
    </span>
  );
}

const strips = [
  { color: "bg-black", text: "text-white", tilt: "-rotate-2" },
  { color: "bg-accent", text: "text-black", tilt: "rotate-1 -mt-1 ml-[4%]" },
];

// Headline on torn strips, one per line of the title ("\n" in the dictionary).
export function TornTitle({ title, className }: { title: string; className: string }) {
  return (
    <h1 className={`flex flex-col items-start font-extrabold leading-[1.1] tracking-[-0.035em] ${className}`}>
      {title.split("\n").map((line, i) => {
        const s = strips[i % strips.length];
        return (
          <span key={line} className={`relative isolate px-[0.4em] pb-[0.3em] pt-[0.22em] ${s.text} ${s.tilt}`}>
            <TornSheet seed={i * 7 + 3} color={s.color} />
            {line}{" "}
          </span>
        );
      })}
    </h1>
  );
}
