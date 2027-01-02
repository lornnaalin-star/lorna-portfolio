import { Feather } from "lucide-react";
import { marginalia } from "@/content/site";

import "./Marginalia.css";

function MarginStars() {
  return (
    <div aria-hidden className="note-margins">
      {[[0, 0, 19], [0, 39, 12], [0, 100, 18], [100, 0, 18], [100, 67, 13], [100, 100, 19],
        [46, 0, 6], [50, 0, 24], [54, 0, 6], [48, 100, 6], [50, 100, 16], [52, 100, 6]
      ].map(([x, y, size], i) => (
        <svg className={size === 6 ? "hidden sm:block" : undefined} key={i} viewBox="0 0 24 24" width={size} height={size}
          style={{ left: x + "%", top: y + "%", animationDelay: -i * 1.3 + "s" }}>
          <path fill="currentColor" d="M12 0 Q13 11 24 12 Q13 13 12 24 Q11 13 0 12 Q11 11 12 0" />
        </svg>
      ))}
    </div>
  );
}

export default function Marginalia() {
  return (
    <section id="marginalia" aria-labelledby="notes-title" className="relative bg-foreground text-background px-8 sm:px-16 py-16 md:py-20">
      <div className="relative mx-auto max-w-5xl border-y-4 border-double border-background/40">
        <MarginStars />
        <header className="grid items-end gap-5 py-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#e9d3d8]">
              <Feather size={18} strokeWidth={1.4} aria-hidden /> What I notice
            </p>
            <h2 id="notes-title" className="mt-3 font-serif text-6xl italic md:text-8xl">Marginalia</h2>
          </div>
          <p className="max-w-72 text-pretty text-sm leading-7 text-background/80 md:pb-2">
            From my private notebook to a public library — the margins are yours, too.
          </p>
        </header>
        <div className="grid md:grid-cols-2 md:gap-x-14">
          {marginalia.map(({ title, text }, index) => (
            <article key={title} className="border-t border-[#e9d3d8]/35 py-7">
              <h3 className="mb-3 flex items-baseline gap-4 font-serif text-3xl italic text-[#e9d3d8]">
                <span aria-hidden className="text-xl">{String(index + 1).padStart(2, "0")}</span>
                {title}
              </h3>
              <p className="text-pretty font-serif text-xl leading-7">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
