

import { Bookmark } from "lucide-react";
import RecipeCard from "../components/recipeCard";


export default function RecipeMenu({browse,savedIds,query,category,setCategory,sort,setSort,toggleSaved,navigate,storageError}){
    return(
        <main className="mx-auto max-w-7xl px-5 pb-16 pt-7 sm:px-8">
            <div className="mb-9 flex items-center gap-2 text-xs font-semibold text-[#5b695f]">
                <a href="#/" className="flex min-h-11 items-center hover:underline focus-visible:ring-2">Home</a><span>/</span><span>{browse?"Recipes":"My recipe box"}</span>
            </div>
           <section className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
                <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a74429]"><span className="h-px w-6 bg-[#a74429]"/>{browse ? "Something delicious starts here":"A little collection of delicious"}</p>
                <h1 className="mt-3 text-sm leading-relaxed text-[#5b695f] sm:text-base">{browse ?"Find your next favourite.":"Your saved recipes."}</h1>
                <p className="mt-3 text-sm leading-relaxed text-[#5b695f] sm:text-base">{browse ? "Simple ingredients, joyful cooking. Explore the collection and save what you love.":"The ones you love. The ones you'll make again. All in one happy place."}</p>
            </div>
            <div className="flex items-center gap-3 self-start rounded-xl border border-[#dedfd3] bg-[#eeefe5] px-5 py-4 md:self-auto "><span className="grid h-11 w-11 place-center rounded-full bg-[#dfe5d5]"><Bookmark/></span><div><p className="text-xl font-extrabold">{savedIds.length}<span className="text-sm font-semibold">recipes saved</span></p><p className="mt-0.5 text-xs text-[#53614f]">Good things worth keeping</p></div></div>
           </section>
           <section aria-label="Recipe collection">
                 <div className="mb-7 flex flex-col justify-between gap-4 border-[#dedfd5] pb-5 lg:flex-row lg:items-center">
                    <div className="flex flex-wrap gap-2 " aria-label="Filter by meal">
                        {["All recipes","Breakfast","Lunch","Dinner","Dessert"].map(item=>{
                            const count= PenTool.filter(r=>item==="All recipes" || r.category===item).length;
                            return <button key={item} onClick={()=>setCategory(item)} aira-pressed={category=== item} className={`min-h-11 cursor-pointer rounded-ful px-4 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:ring-[#a74429] ${category === item ? "bg-[#20372d] text-white":"text-[#536156] hover:bg-[#e8ebdf]"}`}>{item}<span className={`ml-2 rounded-full px-1.5 py-0.5 text-xs ${category === item ? "bg-[#405347]" : "bg-[#e9eade]"}`}>{count}</span></button>
                        })}
                    </div>
                   <label className="flex items-center gap-2 text-sm text-[#59665b]">Sort by:
                    <select aria-label="Sort recipes" value={sort} onChange={event=>setSort(event.target.value)} className="min-h-11 cursor-pointer rounded-lg bg-transprent px-2 font-bold text-[#20372d] focus-visible:ring-2">
                        <option value="recent">Recently saved</option>
                        <option value="quick">Quickest first</option>
                        <option value="az">Name: A-Z</option>
                        </select>
                   </label>
                   <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#5966]">Showing<span className="font-bold text-[#20372d]">{}</span>{visible.length === 1 ? "recipe":"recipes"}{query && `for "${query}" `}</p><button onClick={()=> navigate(browse ? "saved" : "recipes")} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-bold text-[#a74429] hover:under"></button>
                      
                   </div>
                 </div>
           </section>
        </main>
    )
}