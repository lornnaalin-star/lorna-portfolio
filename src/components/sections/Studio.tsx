import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Maximize2, Pause, Play, Shuffle, X } from "lucide-react";
import { artworks, links, studioIntro, type Artwork } from "@/content/site";
import "./Studio.css";

import Reveal from "@/components/ui/Reveal";
import { useInstagramFeed } from "@/lib/useInstagramFeed";

const toRoman = (n: number) =>
  ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI"][n] ?? String(n + 1);

/** Full-size view of a piece with its story. Esc closes; ← → move between pieces. */
function Lightbox({
  pieces,
  index,
  onClose,
  onMove,
}: {
  pieces: Artwork[];
  index: number;
  onClose: () => void;
  onMove: (delta: number) => void;
}) {
  const art = pieces[index];

  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      modal.close();
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-label={art.title}
      className="fixed inset-0 m-auto flex h-dvh max-h-none w-full max-w-none items-center justify-center bg-transparent p-4 text-foreground backdrop:bg-foreground/80 backdrop:backdrop-blur-md md:p-10"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-full w-full max-w-6xl overflow-y-auto rounded-2xl bg-background shadow-2xl md:grid-cols-12 md:overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* artwork */}
        <div className="flex items-center justify-center bg-white/60 p-6 md:col-span-7 md:max-h-[86vh] md:p-10">
          {art.image && (
            <img
              key={art.image}
              src={art.image}
              alt={`${art.title}, by Lorna Lin`}
              className="max-h-[55vh] w-auto max-w-full studio-caption object-contain shadow-[0_20px_50px_-25px_rgba(31,42,86,0.6)] md:max-h-[76vh]"
            />
          )}
        </div>

        {/* story */}
        <div className="flex flex-col justify-between gap-10 p-8 md:col-span-5 md:p-12">
          <div key={art.title} className="studio-caption">
            <p className="text-[10px] tracking-[0.3em] text-muted uppercase">
              Piece {toRoman(index)} of {toRoman(pieces.length - 1)}
            </p>
            <h3 className="mt-5 font-serif text-4xl leading-[1.05] font-light text-foreground md:text-5xl">{art.title}</h3>
            {art.subtitle && (
              <p className="mt-4 font-serif text-xl leading-snug text-accent italic md:text-2xl">{art.subtitle}</p>
            )}
            {(art.medium || art.year) && (
              <p className="mt-5 text-[11px] tracking-[0.16em] text-muted uppercase">
                {[art.medium, art.year].filter(Boolean).join(" · ")}
              </p>
            )}
            <div className="my-8 h-px w-12 bg-accent/40" />
            <p className="text-[11px] tracking-[0.28em] text-muted uppercase">The story</p>
            <p className="mt-3 font-serif text-xl leading-relaxed text-foreground/85 italic md:text-[1.35rem]">
              {art.story ?? "The story behind this piece is coming soon."}
            </p>
            {art.href && (
              <a
                href={art.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-[13px] tracking-[0.08em] text-foreground hover:text-accent"
              >
                View on Instagram <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-6">
            <button
              type="button"
              onClick={() => onMove(-1)}
              className="flex items-center gap-2 text-[13px] tracking-[0.08em] text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft size={15} strokeWidth={1.5} /> Previous
            </button>
            <button
              type="button"
              onClick={() => onMove(1)}
              className="flex items-center gap-2 text-[13px] tracking-[0.08em] text-muted transition-colors hover:text-accent"
            >
              Next <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 rounded-full border border-border bg-background/90 p-2 text-foreground transition-colors hover:text-accent"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>
    </dialog>
  );
}

export default function Studio() {
  const feed = useInstagramFeed(links.instagramFeed);
  const pieces = artworks.some((a) => a.image) ? artworks : feed ?? artworks;
  const [selected, select] = useState(0);
  const [open, setOpen] = useState(false);
  const start = useRef<number | null>(null);
  const count = pieces.length;
  const wall = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!wall.current) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.5;
      update();
    }, { threshold: 0.5 });
    observer.observe(wall.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [count]);

  useEffect(() => {
    if (!playing || !visible || open || count < 2) return;
    const timer = window.setInterval(() => select(i => (i + 1) % count), 5000);
    return () => window.clearInterval(timer);
  }, [playing, visible, open, count]);

  if (!count) return null;
  const index = selected % count;
  const current = pieces[index];
  const move = (step: number) => select((i) => (i + step + count) % count);

  return (
    <section id="studio" aria-label={studioIntro.title}
      className="relative border-y border-border py-20 md:py-24"
      onFocus={(event) => {
        if (!event.target.closest("[data-playback]")) setPlaying(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") setPlaying(false);
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-4 text-xs tracking-[0.28em] text-accent uppercase">{studioIntro.eyebrow}</p>
            <h2 className="font-serif text-5xl md:text-6xl">{studioIntro.title}</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-foreground/75">{studioIntro.body}</p>
        </Reveal>
      </div>

      <Reveal>
        <div ref={wall} className="studio-wall"
          onTouchStart={(e) => { start.current = e.touches[0].clientX; }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={(e) => {
            if (start.current === null) return;
            const distance = start.current - e.changedTouches[0].clientX;
            if (Math.abs(distance) > 48) {
              setPlaying(false);
              move(Math.sign(distance));
            }
            start.current = null;
          }}
        >
          {pieces.map((art, i) => {
            const offset = (i - index + count + Math.floor(count / 2)) % count - Math.floor(count / 2);
            const position = Math.max(-2, Math.min(2, offset));
            return (
              <button key={art.title + i} type="button"
                className="studio-piece"
                data-position={position}
                aria-hidden={Math.abs(offset) > 1}
                tabIndex={offset === 0 ? 0 : -1}
                aria-label={offset ? `Show ${art.title}` : `Open ${art.title}`}
                onClick={() => offset ? select(i) : setOpen(true)}
              >
                {art.image ? (
                  <img src={art.image} alt={art.title} loading="lazy" />
                ) : <span className="font-serif text-5xl">{toRoman(i)}</span>}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mx-auto flex max-w-xl items-center justify-between gap-2 px-4 text-center">
        <button className="studio-arrow" aria-label="Previous artwork" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
        <div className="text-center">
          <p className="text-[11px] tracking-[0.24em] text-accent tabular-nums">{String(index + 1).padStart(2, "0")} / {count}</p>
          <div aria-live={playing ? "off" : "polite"}>
            <h3 key={index} className="studio-caption mt-2 font-serif text-3xl italic md:text-4xl">{current.title}</h3>
          </div>
          <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 py-3 text-xs tracking-wide hover:text-accent">
            <Maximize2 size={14} /> View artwork &amp; story
          </button>
        </div>
        <button className="studio-arrow" aria-label="Next artwork" onClick={() => move(1)}><ArrowRight size={20} /></button>
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-6 text-xs tracking-wide text-accent">
          <button type="button" data-playback onClick={() => setPlaying(value => !value)}
            className="flex min-h-11 items-center gap-2 hover:underline">
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? "Pause slideshow" : "Play slideshow"}
          </button>
          <button type="button" className="group flex min-h-11 items-center gap-2 hover:underline"
            onClick={() => {
              setPlaying(false);
              move(1 + Math.floor(Math.random() * (count - 1)));
            }}>
            <Shuffle size={14} className="motion-safe:transition-transform motion-safe:group-hover:-rotate-12" />
            Surprise me
          </button>
        </div>
      )}
      <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2 px-4" role="group" aria-label="Artwork index">
        {pieces.map((art, i) => (
          <button key={art.title + i} aria-label={`Select ${art.title}`} aria-pressed={index === i}
            onClick={() => select(i)}
            className="size-10 border border-transparent p-0.5 opacity-60 transition-opacity hover:opacity-100 aria-pressed:border-accent aria-pressed:opacity-100 md:size-14">
            {art.image ? <img loading="lazy" src={art.image} alt="" className="size-full object-cover" /> : toRoman(i)}
          </button>
        ))}
      </div>
      {links.instagram && (
        <a href={links.instagram} target="_blank" rel="noopener noreferrer"
          className="mx-auto mt-10 flex w-fit items-center gap-2 text-sm text-foreground/75 hover:text-accent">
          <Instagram size={16} /> {studioIntro.handle} <ArrowUpRight size={14} />
        </a>
      )}
      {open && <Lightbox pieces={pieces} index={index} onClose={() => setOpen(false)} onMove={move} />}
    </section>
  );
}
