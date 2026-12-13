import { Bookmark, Leaf, Whistle ,ArrowRight} from "lucide-react";

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm text-[#e0e6dc] transition-colors hover:text-[#f3c39c] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3c39c]"
    >
      {children}
    </a>
  );
}

export default function Buttomfooter(){
    return(
         <footer className="bg-[#20372d] text-white">
          <div className="mx-auto px-8 sm:px-5">
            <div className="flex flex-col justify-between gap-6 border-b border-[#536858] py-9  md:flex-row">
            <div>
               <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3c39c]">A LITTLE INSPIRATION, EVERYDAY</h4>
               <h1 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Your next favourite is waiting</h1>
            </div>
            <a className="flex shrink-0 min-h-12 justify-center items-center gap-4 rounded-full bg-[#f3c39c] px-6 py-2 text-sm font-extrabold text-[#20372d] tarnsition-colors hover:bg-[#ffdac0] focus-visible:outline-none focus-visible:ring-2 focus-visible:bg-[#f3c39c]">find something delicious →</a>
          </div>
          <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr] lg:gap-10 mt-6">
              <div className="min-w-0">
                   <a href="#/" aria-label="GgRecipe" className="inline-flex min-h-11 items-center gap-3 rounded-sm focus-visible">
                   <span className="grid h-10  w-10 place-items-center rounded-full bg-[#f3c39c] text-[#20372d]"><Leaf/></span>
                   <span className="font-display text-4xl tracking-[-0.04em]">GG-recipe</span>
                   </a>
                   <p className="mt-4 max-w-xs text-sm leading-7 text-[#e0e6dc]">
                    Good food doesn't have to be complicated. Just simple ingredients,
                    a little curiosity, and something worth sharing.
                   </p>
                   <p className="mt-5 front-display text-xl text-[#f3c39c]">Good food. Simple joys.</p>
              </div>
              <nav aria-label="Footer explore navigation">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3c39c]">Explore </h3>
                    <FooterLink>Home</FooterLink>
                    <FooterLink>All recipes</FooterLink>
                    <FooterLink>Saved recipes</FooterLink>
               
              </nav>
              <nav aria-label="Footer explore navigation">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3c39c]">on the menu  </h3>
                    <FooterLink>Breakfast</FooterLink>
                    <FooterLink>Lunch</FooterLink>
                    <FooterLink>Dinner</FooterLink>
                    <FooterLink>Dessert</FooterLink>
              
              </nav>
              <div className="min-w-0 self-start rounded-2xl border border-[#536858] p-5">
                  <span className="text-[#f3c39c]"><Bookmark/></span>
                  <h3 className="mt-3 font-display text-2xl">Keep the good ones.</h3>
                  <p className="mt-2 text-sm leading-6 text-[#e0e6dc]">
                    A home for every "I'm making that again." Your saved recipes stay on this broswer.
                  </p>
                  <FooterLink >
                    <span className="font-bold text-[#f3c39c]">Open your recipe box</span>
                    <ArrowRight/>
                  </FooterLink>
              </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#536858] py-5 text-[#e0e6dc] md:flex-row md:items-center">
            <p>@ {new Date().getFullYear()} Savor. Made for the joy of cooking.</p>
            <button
            type="button"
            onClick={()=> window.scrollTo({top:0, behavior:"instant"})}
            className="flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-sm text-sm font-semibold transition-colors hover:text-[#f3c39c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3c39c]">
              Back to top <ArrowRight/>
            </button>
          </div>
          </div>
         </footer>
    );
}