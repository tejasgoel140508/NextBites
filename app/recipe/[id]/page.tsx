import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map(({ id }) => ({ id }));
}

export default function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<main className="recipe-detail-page">Loading recipe…</main>}>
      <RecipeDetails params={params} />
    </Suspense>
  );
}

async function RecipeDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="recipe-detail-page">
      <Link className="back-to-recipes" href="/#recipes">
        <span aria-hidden="true">←</span> All recipes
      </Link>
      <article className="recipe-detail">
        <div className={`recipe-detail-art recipe-art-${recipe.accent}`} aria-hidden="true">
          <span>{recipe.emoji}</span>
        </div>
        <div className="recipe-detail-content">
          <div className="recipe-meta">
            <span>{recipe.cuisine}</span>
            <span className="meta-dot" aria-hidden="true">·</span>
            <span>{recipe.minutes} min</span>
            <span className="meta-dot" aria-hidden="true">·</span>
            <span>{recipe.category}</span>
          </div>
          <h1>{recipe.title}</h1>
          <p className="recipe-detail-description">{recipe.description}</p>

          <section className="recipe-detail-section">
            <h2>Ingredients</h2>
            <ul>
              {recipe.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </section>

          <section className="recipe-detail-section">
            <h2>Steps</h2>
            <ol>
              {recipe.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}
