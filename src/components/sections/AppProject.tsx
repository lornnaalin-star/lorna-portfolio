import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { links } from "@/content/site";

export default function AppProject() {
  return (
    <Reveal>
      <article id="app" className="flex h-full scroll-mt-24 flex-col justify-between rounded-2xl border border-border bg-card/80 p-8 md:p-10">
        <div>
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-accent">
            In development <span aria-hidden className="h-px w-6 bg-accent/50" /> App
          </p>
          <h3 className="mt-8 font-serif text-4xl leading-[1.05] font-light md:text-5xl">
            The Meridian
          </h3>
          <p className="mt-5 leading-relaxed text-foreground/80">
            I’m building an app version of The Meridian. How can we help readers follow a founder’s story long after the first interview?
          </p>
        </div>
        <div className="mt-12 border-t border-border pt-5 text-right">
          <a href={`mailto:${links.email}?subject=The%20Meridian%20app`}
            className="inline-flex items-center gap-1 text-xs tracking-[0.1em] hover:text-accent">
            Ask me about the app <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
