import { Lightbulb, Feather, HandHeart } from "lucide-react";
import "./rooms.css";
import { practiceRooms, rooms, roomsIntro } from "@/content/site";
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
                      className="float-left mr-4 mb-2 w-24 rounded-lg shadow-sm motion-safe:-rotate-2 motion-safe:transition-transform hover:rotate-0 sm:max-lg:float-none"
                    />
                  )}
                  <p className="text-[15px] leading-relaxed text-foreground/75">{room.reflection}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
