import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "CRISPY-SAGE OMELETTE (Serves 1, 8-inch nonstick)",
  "Eggs: 3 large, 1 tsp water, 1/8 tsp kosher salt, 1/8 tsp black pepper.",
  "Fillings: 4 sage leaves, 2 tbsp goat cheese, 2 tbsp cheddar. Extras: 1 tbsp unsalted butter, 1 tsp honey, 1 tbsp chives.",
  "1. Whisk eggs, water, salt, pepper 30 sec until smooth; rest 5 min.",
  "2. Melt butter on medium 40 sec until foamy; crisp sage medium-low 25 sec, lift to bowl.",
  "3. Pour eggs; push edges with spatula, tilting so liquid fills gaps, 45 sec until glossy.",
  "4. Set low; dot cheeses on half 20 sec. Off heat, slide to warm plate, fold; rest 30 sec, add sage, honey, chives.",
  "Variations (keep eggs, butter): A) Chili-Crisp: cook 2 tbsp scallion whites 25 sec; 2 tbsp cream cheese, 1 tsp chili crisp, 1 tbsp scallion greens. B) Kettle-Chip: skip salt; soak 1/2 cup crushed salted chips in eggs 2 min; 2 tbsp sour cream, 1 tbsp chives.",
  "Tips: 1) Pre-salt relaxes proteins; water steams fluffy. 2) Foaming butter sets gold. 3) Fold glossy; carryover sets silky, never rubbery.",
].join("\n");

const byteLength = Buffer.byteLength(recipe, "utf8");
if (recipe.length < 1 || recipe.length > 1000 || byteLength > 1000) {
  throw new Error(`Recipe out of bounds: chars=${recipe.length}, bytes=${byteLength}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
