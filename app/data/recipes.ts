export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  category: string;
  emoji: string;
  accent: string;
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
  },
];
