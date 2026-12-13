import { Heart } from "lucide-react";
import type { recipeType } from "../types";

type RecipeCardProps = {
  recipe?: recipeType;
  isFavorite?: boolean;
  onFavorite?: (recipe: recipeType) => void;
};

export const sampleRecipes: recipeType[] = [
  {
    id: "1",
    title: "Creamy Tomato Pasta",
    slug: "creamy-tomato-pasta",
    categoryId: "dinner",
    imageUrl: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
    instructionContent: "Cook the pasta, prepare the sauce, and toss together.",
    ingredientList: "Pasta, tomatoes, cream, garlic",
    equipment: "Pot, pan",
    prepTime: 10,
    cookTime: "20 minutes",
    totalTime: "30 minutes",
    yield: "4 servings",
    isActive: true,
  },
  {
    id: "2",
    title: "Garden Vegetable Bowl",
    slug: "garden-vegetable-bowl",
    categoryId: "lunch",
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554",
    instructionContent: "Roast the vegetables and arrange them over cooked grains.",
    ingredientList: "Rice, broccoli, carrots, avocado",
    equipment: "Sheet pan",
    prepTime: 15,
    cookTime: "25 minutes",
    totalTime: "40 minutes",
    yield: "2 servings",
    isActive: true,
  },
  {
    id: "3",
    title: "Berry Yogurt Pancakes",
    slug: "berry-yogurt-pancakes",
    categoryId: "breakfast",
    imageUrl: "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
    instructionContent: "Mix the batter, cook pancakes, and top with berries.",
    ingredientList: "Flour, yogurt, eggs, berries",
    equipment: "Mixing bowl, skillet",
    prepTime: 10,
    cookTime: "15 minutes",
    totalTime: "25 minutes",
    yield: "6 pancakes",
    isActive: true,
  },
];

export default function RecipeCard({ recipe = sampleRecipes[0], isFavorite = false, onFavorite }: RecipeCardProps) {
  return (
    <a href="#">
  <article className="relative overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
    <div className="relative">
      <img
        src={recipe.imageUrl}
        alt={recipe.title}
        className="h-48 w-full object-cover"
      />
      <button
        type="button"
        aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => onFavorite?.(recipe)}
        className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 ${
          isFavorite ? "text-red-500" : "text-slate-400"
        }`}
      >
        <Heart aria-hidden="true" fill={isFavorite ? "currentColor" : "none"} />
      </button>
    </div>
    <h2 className="my-4 mx-2 line-clamp-1 text-xl font-bold text-gray-900">
      {recipe.title}
    </h2>
  </article></a>)}

