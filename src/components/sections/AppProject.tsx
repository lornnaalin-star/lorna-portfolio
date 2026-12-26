import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { links } from "@/content/site";

export default function AppProject() {
  return (
    <section id="app" aria-labelledby="app-title" className="relative mx-auto max-w-6xl px-6 md:px-10">
      <Reveal className="grid items-center gap-7 border-y border-border py-14 md:grid-cols-2 md:gap-14 md:py-20">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-muted">
            <span aria-hidden className="size-2 rounded-full bg-accent motion-safe:animate-pulse" />
            In development
          </p>
          <h2 id="app-title" className="font-serif text-5xl font-light md:text-6xl">
            Building
          </h2>
        </div>
        <div>
          <p className="max-w-md leading-relaxed text-foreground/80">
            I’m working on an app and thinking about how design shapes our choices.
          </p>
          <a href={`mailto:${links.email}?subject=About%20your%20app`}
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-foreground hover:underline">
            Ask me about it <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
