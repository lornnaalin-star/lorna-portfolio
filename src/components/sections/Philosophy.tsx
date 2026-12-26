export default function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="relative px-6 py-20 text-center md:py-28">
      <div className="mx-auto max-w-3xl">
        <div aria-hidden className="mb-6 text-2xl text-accent">✧</div>
        <h2 id="philosophy-title" className="mb-10 font-serif text-5xl tracking-tight text-balance md:text-6xl">
          Things I <em className="text-accent">Suspect</em> Are True
        </h2>
        <ol className="divide-y divide-accent/25 border-y border-accent/25 font-serif text-2xl leading-snug text-balance md:text-3xl [&>li]:py-7">
          <li>
            We don’t live in a post-truth world. We need journalism that follows the facts, even when they undo a good story.
          </li>
          <li>
            What a society chooses to measure reveals what it has forgotten how to value.
          </li>
          <li className="[&>em]:text-accent">
            Ideas alone don’t change the world — only ideas that are <em>heard</em>, <em>understood</em>, and <em>felt</em> do.
          </li>
          <li>Perspective is reality.</li>
        </ol>
      </div>
    </section>
  );
}
