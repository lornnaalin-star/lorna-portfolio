import { ArrowUpRight, Lightbulb, Feather, HandHeart } from "lucide-react";
import "./rooms.css";
import { hero, practiceRooms, roomStories, rooms, roomsIntro } from "@/content/site";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import RoomCard from "@/components/RoomCard";
import Reveal from "@/components/ui/Reveal";

const symbols = [Lightbulb, Feather, HandHeart];

function RoomHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-7 flex items-center gap-5 text-[11px] tracking-[0.24em] text-accent uppercase">
      {children}
      <span aria-hidden className="h-px flex-1 bg-accent/25" />
    </h3>
  );
}

export default function Rooms() {
  return (
    <Section id="rooms">
      <SectionHeader {...roomsIntro} />
      <RoomHeading>Institutions</RoomHeading>
      <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:p-0">
        {rooms.map((room, i) => (
          <Reveal key={room.name} delay={i * 110} className="w-[80%] shrink-0 snap-center sm:w-auto">
            <RoomCard room={room} index={i} />
          </Reveal>
        ))}
      </div>
      <p className="text-center text-xs text-muted sm:hidden">Swipe through {rooms.map(room => room.name).join(" → ")}</p>

      <div className="mt-16">
        <RoomHeading>In practice</RoomHeading>
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-5">
          {practiceRooms.map((room, i) => {
            const Icon = symbols[i];
            return (
              <Reveal key={room.name} delay={i * 110}>
                <article className="sm:px-2 lg:px-6">
                  <h4 className="mb-3 flex items-center gap-3 font-serif text-3xl italic">
                    <Icon aria-hidden className="room-symbol shrink-0 text-accent" strokeWidth={1.2} />
                    {room.name}
                  </h4>
                  {room.photo && (
                    <img
                      src={room.photo.src}
                      alt={room.photo.alt}
                      loading="lazy"
                      className="mb-4 max-h-64 w-full rounded-lg object-contain object-left"
                    />
                  )}
                  <p className="text-[15px] leading-relaxed text-foreground/75">{room.reflection}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
      <div id="perspectives" className="mt-20 border-b border-accent/25">
        <RoomHeading>In my own words</RoomHeading>
        {roomStories.map(({ question, paragraphs, program, quote }, index) => (
          <details key={question} open={index === 0} className="group border-t border-accent/25">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-6 font-serif text-3xl md:gap-8 md:text-4xl [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="text-xl italic text-accent">0{index + 1}</span>
              {question}
              <span aria-hidden className="ml-auto text-accent group-open:hidden">+</span>
              <span aria-hidden className="ml-auto hidden text-accent group-open:block">−</span>
            </summary>
            <div className="max-w-2xl space-y-4 pb-9 leading-7 text-foreground/85 md:ml-14">
              {quote && (
                <blockquote className="border-l border-accent/50 pl-5">
                  <p className="font-serif text-3xl italic text-foreground">“{quote.text}”</p>
                  <footer className="mt-2 text-sm">Adapted from <cite>{quote.source}</cite></footer>
                </blockquote>
              )}
              {paragraphs.map(text => (
                <p key={text}>
                  {text.split("*").map((part, i) => i % 2 ? <em key={i}>{part}</em> : part)}
                </p>
              ))}
              {program && (
                <a href={program.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 overflow-hidden rounded-xl bg-foreground pr-4 text-background hover:underline sm:gap-6">
                  <img src={hero.portrait.src} alt={hero.portrait.alt} loading="lazy"
                    className="h-32 w-20 shrink-0 object-cover sm:w-32" style={{ objectPosition: hero.portrait.focus }} />
                  <span className="flex-1">
                    <span className="block font-serif text-2xl leading-tight sm:text-3xl">{program.name}</span>
                    <span className="mt-1 block text-xs text-[#e9d3d8]">Visit the program website</span>
                  </span>
                  <ArrowUpRight aria-hidden size={18} />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
