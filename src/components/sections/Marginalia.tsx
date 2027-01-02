import { Feather } from "lucide-react";
import { marginalia } from "@/content/site";

export default function Marginalia() {
  return (
    <section id="marginalia" aria-labelledby="notes-title" className="relative bg-[#fbf8f1] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl border-y-4 border-double border-foreground/40">
        <header className="grid items-end gap-5 py-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-accent">
              <Feather size={18} strokeWidth={1.4} aria-hidden /> What I notice
            </p>
            <h2 id="notes-title" className="mt-3 font-serif text-6xl italic md:text-8xl">Marginalia</h2>
          </div>
          <p className="max-w-72 text-pretty text-sm leading-7 text-foreground/80 md:pb-2">
            From my private notebook to a public library — the margins are yours, too.
          </p>
        </header>
        <div className="grid md:grid-cols-2 md:gap-x-14">
          {marginalia.map(({ title, text }, index) => (
            <article key={title} className="border-t border-accent/35 py-7">
              <h3 className="mb-3 flex items-baseline gap-4 font-serif text-3xl italic text-accent">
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
