import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-sparkle">✳</span> GOOD FOOD, NO FUSS
          </span>
          <h1>
            Make room
            <br />
            for <span>something</span>
            <br />
            delicious.
          </h1>
          <p>
            Everyday recipes for the meals you can’t wait to make — simple,
            joyful, and always worth sharing.
          </p>
          <a className="button-primary" href="#recipes">
            Find your next favorite <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-sun" />
          <div className="hero-plate">
            <span>🥗</span>
          </div>
          <span className="hero-note">
            fresh ideas
            <br />
            served daily
          </span>
        </div>
      </section>

      <section className="recipes-section" id="recipes">
        <div className="section-heading">
          <div>
            <span className="eyebrow section-eyebrow">A LITTLE INSPIRATION</span>
            <h2>Recipes to make your day.</h2>
          </div>
          <p>
            Good things are cooking.
            <br />
            Pick a plate and dig in.
          </p>
        </div>
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <span className="brand-mark footer-mark">
          next<span>bites</span>
          <span className="brand-dot">.</span>
        </span>
        <p>Made for good food and good days.</p>
      </footer>
    </main>
  );
}
