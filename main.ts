import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "PARMESAN-LACE GOAT CHEESE OMELETTE (Serves 1, 8-in nonstick)",
  "Eggs: 3 large, 1 tsp water, 1/4 tsp salt, 1/8 tsp pepper.",
  "Fillings: 3 tbsp grated Parmesan, 2 tbsp goat cheese. Extras: 1 tbsp butter, 1 tsp honey, 1/8 tsp chili flakes, 1 tbsp chives, 1/4 tsp lemon zest.",
  "1. Whisk egg mix 30 sec; rest 5 min; warm plate.",
  "2. Heat pan medium 1 min; melt butter 30 sec till foamy; scatter Parmesan 25 sec till lacy, set medium-low.",
  "3. Pour eggs; wait 10 sec, swirl top with spatula 35 sec to glossy curds, lace intact.",
  "4. Set low; dot goat cheese on half 20 sec. Off heat, fold onto plate crisp-side up; rest 30 sec, add honey, chili, chives, zest.",
  "Variations: A) Chili-Lace: swap Parmesan for 1/3 cup cheddar; honey & chili for 1 tsp chili crisp, 2 tbsp scallions. B) Potato-Chip: skip salt, lace, honey, chili; soak 1/2 cup crushed salted chips in eggs 3 min.",
  "Tips: 1) 5-min pre-salt relaxes proteins; water steams fluffy. 2) Lower heat sets lace gold. 3) Fold glossy; carryover sets silky, never rubbery.",
].join("\n");

const byteLength = Buffer.byteLength(recipe, "utf8");
if (recipe.length < 1 || recipe.length > 1000 || byteLength > 1000) {
  throw new Error(`Recipe out of bounds: chars=${recipe.length}, bytes=${byteLength}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
