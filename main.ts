import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Cheddar-Lace Honey Toast

1 slice sourdough + 4 pantry staples: 1 tbsp butter, 1/4 cup shredded cheddar, 1 tsp honey, pinch chili flakes.

1. Toast sourdough 3 min until crisp and golden.
2. Spread butter edge to edge; scatter cheddar in a thin layer.
3. Broil/toast 2 min until cheese bubbles and laces at the edges.
4. Drizzle honey, sprinkle chili flakes, rest 30 seconds.

First bite: shattering crust, salty-crisp cheese lace, warm honey melting into butter, tiny chili glow. Sweet, salty, crunchy — midnight solved.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
