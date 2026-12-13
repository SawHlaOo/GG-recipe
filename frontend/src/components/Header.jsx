
import { useState } from 'react';
import { Bookmark, Menu, Search, Utensils, X } from 'lucide-react';




const Header=()=>{
  const [menuOpen, setMenuOpen] = useState(false);
  return ( <div className='mb-6'>
       <header className="border-b border-[#dce2d9] bg-[#fffdf9]">
        <div className="bg-[#20372d] px-5 py-2 text-center text-[11px] font-bold tracking-[0.14em] text-white uppercase sm:text-xs">
               Convenient Recipes is there for you
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex h-19 items-center justify-between gap-6 lg:h-22"> 
            <a href="#"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Recipe99">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e9653f] text-white transition-transform group-hover:-rotate-6">
                <Utensils aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="font-display text-[29px] leading-none tracking-[-0.04em] text-[#20372d]">Recipe99</span>
            </a>

         <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>Recipes</a>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>Instant Recipes</a>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>Meal Plans</a>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>About</a>
         </nav>
         
         <div className="hidden items-center gap-2 sm:flex">
            <button type="button"
             className="grid h-11 cursor-pointer place-items-center rounded-full text-[#31483e] transition-colors hover:text-[#e45e39]"
             aria-label="Saved recipes">
                <Bookmark/>
            </button>
            <a href="#" className="rounded-full bg-[#e9653f] px-5 py-3 text-sm font-extrabold text-white shadow-[0_3px_0_#bd4527] transition-all hover:-translate-y-0.5 hover:bg-[#df5934]">
                Get our newsletter
            </a>
         </div>
         <button
         type="button"
         className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#d7ddd4] text-[#20372d] lg:hidden"
         aria-label={menuOpen ? "Close menu": "Open Menu"}
         aria-expanded={menuOpen}
         onClick={() => setMenuOpen(!menuOpen)}>

           {menuOpen ? <X/> : <Menu/>}
         </button>
          </div>
          {menuOpen && (
            <nav className='border-t border-[#e4e8e1] py-4 lg:hidden grid gap-1'>
           <div className='grid gap-1'>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>Recipes</a>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>Instant Recipes</a>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>Meal Plans</a>
            <a href="#" className={'text-sm font-bold transition-colors hover:text-[#e45e39] text-[#31483e]'}>About</a>
            <a href='#newsletter' className='mt-2 rounded-full bg-[#e9653f] px-5 py-3 text-sm font-extrabold text-white sm:hidden'>
                Get our newsletter
            </a>
            </div>
            </nav>)}
        </div>
            <div className='border-t border-[#edf0e9] bg-[#f5f3ed]'>
                <div className='mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 sm:px-8'>
                    <span className='hidden whitespace-nowrap text-xs font-extrabold tracking-[0.08em] text-[#65756d] uppercase md:block'>
                        what are you craving?
                    </span>
                    <form className='flex min-w-0 flex-1 items-center overflow-hidden rounded-full border border-[#d9ded6] bg-white shadow-sm focus-within:border-[#e9653f] focus-within:ring-2 focus-within:ring-[#e9653f]/15
                    'onSubmit={(event)=> event.preventDefault()}>
                        <Search aria-hidden="true" className="ml-4 h-5 w-5 shrink-0 text-[#738078]"/>
                        <label htmlFor='recipe-search' className='sr-only'>
                            Search recipe
                        </label>
                        <input
                        id='recipe-search'
                        type='search'
                        placeholder="Search recipes, ingredients, and more"
                        className='min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#20372d] outline-none placeholder:text-[#89938d]'/>
                    
                         <button type='submit'
                         className='m-1.5 shrink-0 cursor-pointer rounded-full bg-[#20372d] px-5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#e9653f] sm:px-7 sm:text-sm'>
                           Search
                         </button>
                    </form>
                </div>
            </div>
       </header>
   </div>
    )
}

export default Header;