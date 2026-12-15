import Link from "next/link";

export default function NotFound() {
  return (
    <main className="recipe-detail-page">
      <h1>Recipe not found</h1>
      <p>Sorry, we couldn’t find that recipe. Browse our recipes and find something delicious.</p>
      <Link className="button-primary" href="/">
        Back to all recipes <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
