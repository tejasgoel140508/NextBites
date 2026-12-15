import type { Recipe } from "../data/recipes";
import Link from "next/link";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link className="recipe-card" href={`/recipe/${recipe.id}`} aria-label={`View ${recipe.title} recipe`}>
      <div className={`recipe-art recipe-art-${recipe.accent}`} aria-hidden="true">
        <span className="recipe-emoji">{recipe.emoji}</span>
        <span className="recipe-category">{recipe.category}</span>
      </div>
      <div className="recipe-card-content">
        <div className="recipe-meta">
          <span>{recipe.cuisine}</span>
          <span className="meta-dot" aria-hidden="true">·</span>
          <span>{recipe.minutes} min</span>
        </div>
        <h2>{recipe.title}</h2>
        <p>{recipe.description}</p>
        <span className="recipe-link">
          View recipe <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
