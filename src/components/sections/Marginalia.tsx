import { Feather } from "lucide-react";
import { marginalia } from "@/content/site";

export default function Marginalia() {
  return (
    <section id="marginalia" className="relative bg-white/30 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-accent uppercase">
            <Feather size={19} strokeWidth={1.4} aria-hidden /> Open pages
          </div>
          <h2 className="mt-5 font-serif text-6xl italic">Marginalia</h2>
          <p className="mt-4 max-w-64 text-pretty text-sm leading-7 text-foreground/75">
            Somewhere between a private notebook and a public library. The margins are yours, too.
          </p>
        </div>
        <div className="border-b border-accent/25">
          {marginalia.map(({ title, text }, index) => (
            <article key={title} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-accent/25 py-6">
              <span aria-hidden className="font-serif text-xl italic text-accent">0{index + 1}</span>
              <div>
                <h3 className="mb-2 font-serif text-3xl italic text-accent">{title}</h3>
                <p className="text-[15px] leading-7">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
