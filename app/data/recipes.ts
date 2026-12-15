export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  category: string;
  emoji: string;
  accent: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "lemon-pasta",
    title: "Lemon Butter Pasta",
    description: "Silky, bright, and finished with a shower of parmesan.",
    minutes: 20,
    cuisine: "Italian",
    category: "Quick & easy",
    emoji: "🍋",
    accent: "lemon",
    ingredients: [
      "8 oz pasta",
      "2 tbsp butter",
      "1 lemon, zested and juiced",
      "1/2 cup grated parmesan",
      "1/4 cup reserved pasta water",
      "Salt and black pepper",
    ],
    steps: [
      "Cook the pasta in salted water until al dente, then reserve 1/4 cup of the water before draining.",
      "Melt the butter in the warm pot and stir in the lemon zest and juice.",
      "Add the pasta, parmesan, and pasta water. Toss until glossy, then season with salt and pepper.",
    ],
  },
  {
    id: "crispy-tacos",
    title: "Crispy Chickpea Tacos",
    description: "Smoky chickpeas, crunchy slaw, and creamy lime sauce.",
    minutes: 30,
    cuisine: "Mexican",
    category: "Plant-based",
    emoji: "🌮",
    accent: "taco",
    ingredients: [
      "1 can chickpeas, drained",
      "1 tsp smoked paprika",
      "8 small corn tortillas",
      "2 cups shredded cabbage",
      "1/4 cup plain yogurt",
      "1 lime",
    ],
    steps: [
      "Season the chickpeas with smoked paprika, salt, and a little oil, then roast at 425°F until crisp.",
      "Stir the yogurt with lime juice and a pinch of salt to make the sauce.",
      "Warm the tortillas and fill with chickpeas, cabbage, and lime sauce.",
    ],
  },
  {
    id: "miso-salmon",
    title: "Miso Glazed Salmon",
    description: "Sweet-savory glaze with fluffy rice and greens.",
    minutes: 25,
    cuisine: "Japanese",
    category: "High protein",
    emoji: "🍣",
    accent: "salmon",
    ingredients: [
      "2 salmon fillets",
      "2 tbsp white miso",
      "1 tbsp honey",
      "1 tsp soy sauce",
      "2 cups cooked rice",
      "2 cups steamed greens",
    ],
    steps: [
      "Mix the miso, honey, and soy sauce, then spread the glaze over the salmon.",
      "Bake at 400°F for 12–15 minutes, until the salmon flakes easily.",
      "Serve with warm rice and steamed greens.",
    ],
  },
  {
    id: "berry-pancakes",
    title: "Berry Cloud Pancakes",
    description: "Soft weekend pancakes piled high with fresh berries.",
    minutes: 25,
    cuisine: "American",
    category: "Breakfast",
    emoji: "🥞",
    accent: "berry",
    ingredients: [
      "1 1/2 cups all-purpose flour",
      "2 tbsp sugar",
      "1 tbsp baking powder",
      "1 cup milk",
      "1 egg",
      "1 cup mixed fresh berries",
    ],
    steps: [
      "Whisk the flour, sugar, and baking powder in a bowl. In another bowl, whisk the milk and egg.",
      "Fold the wet ingredients into the dry ingredients just until combined.",
      "Cook small scoops on a buttered skillet until bubbles form, flip, and cook until golden. Serve with berries.",
    ],
  },
  {
    id: "green-goddess-bowl",
    title: "Green Goddess Bowl",
    description: "A feel-good bowl with avocado, grains, and herby dressing.",
    minutes: 35,
    cuisine: "California",
    category: "Plant-based",
    emoji: "🥑",
    accent: "avocado",
    ingredients: [
      "2 cups cooked farro or quinoa",
      "1 ripe avocado",
      "1 cucumber, sliced",
      "1 cup fresh herbs",
      "1/4 cup plain yogurt",
      "1 lemon",
    ],
    steps: [
      "Divide the cooked grains between bowls and top with cucumber and sliced avocado.",
      "Blend the herbs with yogurt, lemon juice, and a splash of water until pourable.",
      "Drizzle the dressing over the bowls and season to taste.",
    ],
  },
  {
    id: "tomato-soup",
    title: "Roasted Tomato Soup",
    description: "Slow-roasted tomatoes blended into a cozy classic.",
    minutes: 40,
    cuisine: "Mediterranean",
    category: "Comfort food",
    emoji: "🍅",
    accent: "tomato",
    ingredients: [
      "2 lb ripe tomatoes, halved",
      "1 small onion, quartered",
      "3 garlic cloves",
      "2 tbsp olive oil",
      "2 cups vegetable broth",
      "1/4 cup cream (optional)",
    ],
    steps: [
      "Arrange the tomatoes, onion, and garlic on a tray. Drizzle with olive oil and roast at 425°F for 30 minutes.",
      "Transfer the roasted vegetables and broth to a pot and blend until smooth.",
      "Warm gently, stir in cream if desired, and season with salt and pepper.",
    ],
  },
];

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === id);
}
