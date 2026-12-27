import SmartLink from "@/components/ui/SmartLink";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { links, meridianFeature, posts, writingIntro, type Post } from "@/content/site";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const postHref = (p: Post) => p.href ?? `/writing/${p.slug}`;

/**
 * IV · Writing — a mini editorial archive: one featured piece,
 * then an indexed table of contents. Edit `posts` in src/content/site.ts.
 */
export default function Writing() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return (
    <Section id="writing">
      <SectionHeader {...writingIntro} />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Featured */}
        <Reveal className={rest.length ? "lg:col-span-5" : "lg:col-span-12"}>
          <SmartLink
            href={postHref(featured)}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card/80 p-8 transition-all duration-700 hover:border-accent/30 hover:shadow-[0_30px_70px_-35px_rgba(31,42,86,0.3)] md:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--color-glow-lavender),transparent_70%)] transition-transform duration-1000 group-hover:scale-125"
            />
            <div className="relative">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-accent">
                {featured.status ?? "Featured"} <span className="h-px w-6 bg-accent/50" /> {featured.kind}
              </p>
              <h3 className="mt-8 font-serif text-4xl leading-[1.05] font-light text-foreground md:text-5xl">
                {featured.title}
              </h3>
              <p className={`mt-6 leading-relaxed text-muted ${rest.length ? "text-[15px]" : "max-w-2xl text-[17px]"}`}>{featured.excerpt}</p>
              {featured.quote && (
                <figure className="mt-8 max-w-2xl border-l border-accent/40 pl-5">
                  <blockquote className="font-serif text-2xl leading-snug text-foreground/85 italic md:text-3xl">
                    “{featured.quote}”
                  </blockquote>
                  {featured.quoteSource && (
                    <figcaption className="mt-2 text-[11px] tracking-[0.18em] text-muted uppercase">— {featured.quoteSource}</figcaption>
                  )}
                </figure>
              )}
            </div>
            <div className="relative mt-12 flex items-center justify-between border-t border-border pt-5 text-[12px] tracking-[0.1em] text-muted">
              <span>
                {[featured.date, featured.readTime].filter(Boolean).join(" · ")}
              </span>
              <span className="flex items-center gap-1 text-foreground transition-colors group-hover:text-accent">
                {featured.status ? "About it" : "Read"}
                <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </SmartLink>
        </Reveal>

        {/* Archive index — only when there's more than one piece */}
        {rest.length > 0 && (
        <div className="lg:col-span-7">
          <Reveal>
            <div className="hidden grid-cols-12 border-b border-border pb-3 text-[10px] uppercase tracking-[0.28em] text-muted md:grid">
              <span className="col-span-1">No.</span>
              <span className="col-span-7">Title</span>
              <span className="col-span-2">Form</span>
              <span className="col-span-2 text-right">Date</span>
            </div>
          </Reveal>
          <ol>
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 90}>
                <SmartLink
                  href={postHref(p)}
                  className="group grid grid-cols-12 items-baseline gap-y-2 border-b border-border py-7 transition-colors duration-500"
                >
                  <span className="col-span-2 font-serif text-sm text-muted italic md:col-span-1">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <div className="col-span-10 md:col-span-7">
                    <h4 className="font-serif text-2xl leading-tight text-foreground transition-colors duration-500 group-hover:text-accent md:text-[1.75rem]">
                      {p.title}
                    </h4>
                    <p className="mt-2 max-h-0 overflow-hidden text-[14px] leading-relaxed text-muted opacity-0 transition-all duration-700 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">
                      {p.excerpt}
                    </p>
                  </div>
                  <span className="col-span-6 col-start-3 text-[12px] tracking-[0.12em] text-muted md:col-span-2 md:col-start-auto">
                    {p.kind}
                  </span>
                  <span className="col-span-4 text-right text-[12px] tracking-[0.08em] text-muted md:col-span-2">
                    {p.date}
                  </span>
                </SmartLink>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <SmartLink
              href="/writing"
              className="group mt-8 inline-flex items-center gap-2 text-[13px] tracking-[0.08em] text-foreground transition-colors hover:text-accent"
            >
              Browse the full archive
              <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </SmartLink>
          </Reveal>
        </div>
        )}
      </div>

      {/* The Meridian — the publication Lorna is building. Edit `meridianFeature` in site.ts. */}
      {links.meridian && (
        <Reveal>
          <div
            className="group relative mt-20 block overflow-hidden rounded-[2rem] border border-border bg-foreground px-8 py-12 text-background transition-all duration-700 hover:shadow-[0_30px_80px_-35px_rgba(31,42,86,0.6)] md:px-14 md:py-16"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 -right-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(233,211,216,0.28),transparent_70%)] transition-transform duration-1000 group-hover:scale-125"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(221,218,238,0.18),transparent_70%)]"
            />
            <div className="relative grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-background/60">
                  <span className="h-px w-8 bg-[#e9d3d8]/60" />
                  {meridianFeature.label}
                </p>
                <h3 className="mt-6 font-serif text-5xl font-light md:text-7xl">
                  {meridianFeature.title.split(" ").slice(0, -1).join(" ")}{" "}
                  <em className="text-[#e9d3d8]">{meridianFeature.title.split(" ").slice(-1)}</em>
                </h3>
                <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-background/70">{meridianFeature.body}</p>
                {meridianFeature.vision && (
                  <div className="mt-10 max-w-xl border-l border-[#e9d3d8]/40 pl-6">
                    <p className="text-[10px] tracking-[0.3em] text-background/50 uppercase">The vision</p>
                    {meridianFeature.visionQuote && (
                      <p className="mt-4 font-serif text-3xl leading-tight font-light text-[#e9d3d8] italic md:text-4xl">
                        “{meridianFeature.visionQuote}”
                      </p>
                    )}
                    <p className="mt-4 font-serif text-lg leading-relaxed text-background/80 italic md:text-xl">
                      {meridianFeature.vision}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center gap-6 md:col-span-5">
                <MeridianDemo />
                <a href={links.meridian} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-background/25 px-6 py-3 text-[14px] tracking-[0.02em] transition-colors duration-500 group-hover:border-[#e9d3d8] group-hover:text-[#e9d3d8]">
                  {meridianFeature.linkLabel}
                  <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {meridianFeature.preview && (
              // The Meridian's homepage, rising out of the card at a gentle tilt
              <Reveal className="meridian-preview relative mt-14 -mb-12 [perspective:1600px] md:mt-16 md:-mb-16">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-[10%] top-6 h-2/3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(204,200,240,0.35),transparent_70%)] blur-2xl"
                />
                <a href={links.meridian} target="_blank" rel="noopener noreferrer" className="relative block mx-auto w-full max-w-4xl origin-bottom overflow-hidden rounded-t-xl border border-b-0 border-background/20 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-[900ms] ease-out [transform:rotateX(14deg)] motion-safe:group-hover:[transform:rotateX(4deg)_translateY(-6px)]">
                  <div className="flex items-center gap-2 border-b border-black/5 bg-[#ece8e3] px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e0786f]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e3b65b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#7fbf6a]" />
                    <span className="mx-auto rounded-md bg-white/70 px-2 sm:px-10 py-0.5 text-[11px] tracking-[0.04em] text-black/50">
                      {meridianFeature.linkLabel}
                    </span>
                  </div>
                  <div className="meridian-page overflow-hidden">
                    <img
                      src={meridianFeature.preview}
                      alt="The Meridian homepage and latest stories"
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="block w-full"
                    />
                  </div>
                  {/* fade the bottom of the page into the card */}
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-foreground/60 to-transparent" />
                </a>
              </Reveal>
            )}
          </div>
        </Reveal>
      )}
    </Section>
  );
}

function MeridianDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const preview = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = preview.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!open && !paused && entry.intersectionRatio >= 0.4) {
        video.play().catch(error => {
          if (error.name !== "AbortError") setPaused(true);
        });
      } else video.pause();
    }, { threshold: 0.4 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [open, paused]);

  return (
    <>
      <div className="relative mt-12 w-full">
        <svg aria-hidden viewBox="0 0 400 300" className="pointer-events-none absolute left-1/2 top-1/2 w-[118%] -translate-x-1/2 -translate-y-1/2 overflow-visible text-[#e9d3d8]">
          <g transform="rotate(22 200 150)" stroke="currentColor" strokeOpacity=".32" strokeWidth=".75" fill="none">
            {[48, 102, 146].map(r => <ellipse key={r} cx="200" cy="150" rx={r} ry="146" />)}
            <ellipse cx="200" cy="150" rx="205" ry="71" transform="rotate(-54 200 150)" />
          </g>
          <path fill="currentColor" d="M255 -1Q256 14 267 15Q256 16 255 31Q254 16 243 15Q254 14 255 -1" />
        </svg>
        <button type="button" aria-haspopup="dialog"
          className="relative block w-full overflow-hidden rounded-xl border border-[#e9d3d8]/50 bg-foreground shadow-2xl transition-colors hover:border-white"
          onClick={() => {
            setOpen(true);
            dialog.current?.showModal();
          }}>
          <video ref={preview} muted loop playsInline preload="none" aria-hidden
            className="block aspect-video w-full"
            poster={`${import.meta.env.BASE_URL}meridian-teaser.jpg`}
            src={`${import.meta.env.BASE_URL}meridian-teaser.mp4`} />
          <span className="flex h-12 items-center gap-3 border-t border-white/15 bg-white/5 pl-4 text-sm">
            <Play size={14} fill="currentColor" /> Watch demo · 1 min
          </span>
        </button>
        <button type="button" aria-label={paused ? "Play preview" : "Pause preview"}
          className="absolute bottom-px right-px grid size-12 place-items-center hover:text-[#e9d3d8]"
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <dialog ref={dialog} aria-label="The Meridian demo"
        className="fixed inset-0 m-auto w-[94vw] max-w-5xl rounded-2xl bg-foreground text-background shadow-2xl backdrop:bg-black/75"
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="flex items-center justify-between px-5 py-2">
          <span className="font-serif text-xl">The Meridian</span>
          <button type="button" aria-label="Close demo" className="p-3" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {open && (
          <video controls autoPlay playsInline aria-label="The Meridian demo"
            className="block aspect-video max-h-[75dvh] w-full bg-black"
            src={`${import.meta.env.BASE_URL}meridian-demo.mp4`} />
        )}
      </dialog>
    </>
  );
}
