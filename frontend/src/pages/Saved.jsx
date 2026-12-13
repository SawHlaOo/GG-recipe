

import { Bookmark, Leaf,ArrowRight,Clock } from "lucide-react";
import RecipeCard from "../components/recipeCard";


export default function Saved_Card(){
    return(
        <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
            <nav aria-label="mb-5 flex item-center gap-3 text-sm text-[#59665b]">
                <a className="flex min-h-11 items-center hover:underline focus-visible:ring-2">Home</a>
                <span aria-hidden="true">/</span>
                <a aria-current="page" className="font-semibold text-[#20372d]">Saved recipes</a>
            </nav>
            <section className="overflow-hidden rounded-3xl bg-[#20372d] "> 
                <div className="pointer-event-none absolute -right-12 -top-16 h-72 w-72 rounded-full border-[#48604f]" aria-hidden="true"/>
                <div className="pointer-events-none absolute -buttom-32 right-12 h-12 rounded-full border border-[#48604f]" aria-hidde="true"/>
                <div className="relative flex flex-col justify-between gap-8 lg:flex-row">

                <div className="max-w-xl">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e5d9b9]">
                   <Bookmark/> Your personal recipe box
                </p>
                <h1 className="font-display text-4xl leading-tight tracking-[-0.035em] sm:text-5xl">
                    Good taste. <span className="text-[#f3c39c]">Saved</span>
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-tight tracking-[-0.035em] sm:text-base">
                  The quick weeknight wins. The slow Sunday favourites.
                  Everyting you can't wait to make again, right here.
                </p>
                </div>

                <div className="grid grid-cols-3 gap-5 border-t border-[#586c5d] pt-6 lg:min-w-72 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    {[  
                    [Saved_Card.length, "Recipe" ],
                    [quickCount,"30 min or less"],
                    [mealCount,"Meal types"]].map(([value,label])=>(
                        <div key={label}>
                            <p className="font-display text-[#f3c39c]">{value}</p>
                            <p className="mt-2 text-xs leading-relaxed text-[#e0e6dc]">{label}</p>
                        </div>
                    ))}
                </div>
                </div>
                </section>

            <div className="mt-9 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
                <aside className="min-w-0">
                 <h className="mb-4 text-xs font-extrabold uppercase tracking-[0.15em] text-[#59665b]">Your collections</h>
                 <nav aria-label="Saved recipe categories" className="flex flex-wrap gap-2 lg:flex-col">
                    {categories.map((item,index)=>{
                        const count= Saved_Card.filter(recipe=> item=== "All recipes" || recipe.category === item).length;
                        const active =category === item;
                        return(
                            <button key={item}
                            aria-pressed={active}
                            onClick={()=> setCategory(item)}
                            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-4 text-left text-sm transition-colors foucus-visible:ring-2 focus-visible:ring-[#a74429] ${active ? "bg-[#e7ebdf] font-extrabold text-[#20372d]":"font-semibold text-[#59665b] hover:bg-[#eeefe5]"}`}>
                                {index === 0 ? <Bookmark/>:<Leaf/>}
                                <span className="flex-1">{item}</span>
                                <span className={`rounded-md px-2 py-1 text-xs ${active ? "bg-[#20372d] text-white" : "bg-[#e9eade] text-[#465341]"}`}>{count}</span>
                            </button> )})}  </nav>
                            <nav>
                                <div className="mt-6 hidden rounded-2xl border border-[#dedfd3] p-5 lg:block">
                                    <Leaf className="mb-4"/>
                                    <h3 className="font-dispaly text-2xl">A little inspiration?</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#59665b]">Your next go-to recipe could be one click away.</p>
                                    <button onClick={()=> NavigateEvent("recipes")} className="mt-4 flex min-h-11 cursor-pointer items-center gap-2 text-sm font-extrabold text-[#a74429] hover:underline focus-visible:ring-2">
                                         Explore recipes <ArrowRight/>
                                    </button>
                                </div>
                            </nav>
                </aside>

                <section className="min-w-0" aria-labelledby="saved-collection-heading">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="saved-collection-heading" className="font display text-3xl tracking-tight">
                                {category === "All recipes" ? "All your favourites" : `${category} favourites`}
                            </h2>
                            <p aria-live="polite" className="mt-1 text-sm text-[#59665b]">
                                {visible.length} {visible.length ===1 ? "recipe" : "recipes"} to look forward to{query ? `for "${query}"`:"."}
                            </p>
                        </div>
                        <label className="flex min-h-11 items-center gap-2 text-sm text-[#59665b]">
                            Sort by
                            <select aria-label="Sort saved recipes" value={sort} onChange={event=> SquareSplitHorizontal(event.target.value)}
                            className="min-h-11 max-w-full cursor-pointer rounded-lg border border-[#dedfd3] bg-[#fffdf9] px-3 font-bold text-[#20372d] focus-visible:ring-2">
                                <option value="recent">Recently Saved</option>
                                <option value="quick">Quickest first</option>
                                <option value="az">Name: A-Z</option>
                            </select>
                        </label>
                    </div>
                     <div className="mb-6 mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[#dedfd3] py-3">
                        <button aria-pressed={quickOnly} onClick={()=>setQuickOnly(!quickOnly)}
                            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold focus-visible:ring-2 ${quicOnly ? "border-[#20372d] bg-[#20372d] text-white": "border-[#d5dacd] bg-[#fffdf9] text-[#465341] hover:bg-[#eeefe5]"}`}>
                                <Clock/>
                            </button>
                            <span className="flex items-center gap-2 text-xs text-[#59665b]"><Bookmark/> Made for your "make again" list</span>
                     </div>
                     {
                        visible.length > 0 ?(
                            <div className="grid items-start gap-5 md:grid-cols-2">
                                {visible.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} saved={true} onToggle={toggleSaved}/>)}
                            </div>
                        ):(<div className="rounded-2xl border border-dashed border-[#b8c3af] bg-[#fffdf9] px-6 py-14 text-center">
                            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e7ebdf]"><Bookmark/></span>
                            <h3 className="mt-5 font-display text-3xl">{saved.length ? "No favourites match just yet":"Your recipe box is ready."}</h3>
                            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#59665b]">
                                {saved.length ? "Try another meal type, turn off the quick filter, or change your search above." : "Save a recipe that catches your eye and we'll keep it right here for next time"}
                            </p>
                            <button onClick={()=> NavigateEvent("recipes")} className="mt-6 min-h-11 cursor-pointer rounded-full bg-[#20372d] px-6 py-3 text-sm font-bold text-white hover:bg-[#354f40] focus-visible:ring-2">Find something delicious 
                            </button>
                        </div>)
                     }
                     <div className="mt-7 flex items-start gap-2 border-t border-[#dedfd3] pt-5 text-sm leading-relaxed text-[#59665h]">
                        <Leaf/>
                        <p>{storageError ? "Broswer storage is unavailable. Changes last for this session only.": "A collection just for you. Your favourites are saved on this broswer, ready when inspiration strikes."}</p>
                     </div>
                </section>
            </div>
        </main>

    )
}
