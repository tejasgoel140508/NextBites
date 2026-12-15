"use client";

import { useState } from "react";
import type { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();
  const matches = recipes.filter(
    (recipe) =>
      recipe.title.toLowerCase().includes(normalizedSearch) ||
      recipe.cuisine.toLowerCase().includes(normalizedSearch),
  );

  return (
    <>
      <label className="recipe-search-label" htmlFor="recipe-search">
        Search by recipe or cuisine
      </label>
      <input
        className="recipe-search"
        id="recipe-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Try pasta or Italian"
      />
      {matches.length > 0 ? (
        <div className="recipe-grid">
          {matches.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="no-recipes-message">
          No recipes match “{search}”. Try another recipe or cuisine.
        </p>
      )}
    </>
  );
}
