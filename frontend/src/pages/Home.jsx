import { useState } from "react";

export default function HomePage() {
  const [failed, setFailed] = useState(false);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
      <section className="grid overflow-hidden rounded-3xl border border-[#dedfd3] bg-[#eeefe5] md:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-7 py-12 lg:p-14">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a74429]">
            Fresh inspiration for everyday cooking
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.08] tracking-[-0.035em] lg:text-6xl">
            Good food,<br />made simple.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#536156]">
            A little inspiration goes a long way. Find approachable recipes,
            discover new favorites, and make something wonderful today.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#/recipes" className="flex min-h-11 items-center rounded-full bg-[#20372d] px-6 py-3 text-sm font-bold text-white hover:bg-[#354f40] focus-visible:ring-2">
              Explore all recipes →
            </a>
            <a href="#/saved" className="flex min-h-11 items-center rounded-full border border-[#8a9986] px-6 py-3 text-sm font-bold hover:bg-[#dfe5d5] focus-visible:ring-2">
              My saved recipes
            </a>
          </div>
        </div>
        <div className="min-h-72 bg-[#dfe5d5] md:min-h-[460px]">
          {failed ? (
            <div className="grid h-full min-h-72 place-items-center p-8 text-center">
              <div><svg aria-hidden="true" className="mx-auto h-16 w-16 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 4C8 2 2 10 8 16s14 0 12-12ZM5 21 16 10" /></svg><p className="mt-4 font-display text-3xl">Fresh from the kitchen.</p></div>
            </div>
          ) : (
            <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85" alt="Fresh green pasta with tomatoes and herbs" onError={() => setFailed(true)} className="h-full w-full object-cover" />
          )}
        </div>
      </section>
      <section className="py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#a74429]">Find your inspiration</p><h2 className="mt-2 font-display text-3xl">What sounds good today?</h2></div>
          <a href="#/recipes" className="flex min-h-11 items-center text-sm font-bold text-[#a74429] underline focus-visible:ring-2">Browse the recipe collection →</a>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Breakfast", "A delicious start to the day.", "01"],
            ["Lunch", "A fresh little midday reset.", "02"],
            ["Dinner", "Something worth gathering for.", "03"],
            ["Dessert", "Save a little room for joy.", "04"],
          ].map(([name, description, number]) => (
            <a key={name} href={`#/recipes?category=${encodeURIComponent(name)}`} className="rounded-2xl border border-[#dedfd3] bg-[#fffdf9] p-6 transition-colors hover:bg-[#eeefe5] focus-visible:ring-2">
              <p className="text-xs font-extrabold tracking-widest text-[#a74429]">{number} / THE EVERYDAY COLLECTION</p>
              <h3 className="mt-6 font-display text-2xl">{name} <span aria-hidden="true">→</span></h3>
              <p className="mt-2 text-sm leading-relaxed text-[#536156]">{description}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}