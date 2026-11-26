import { mkdirSync, writeFileSync } from "node:fs";

// One line to my younger self: a single sentence, told directly to
// the kid I was, drawn from a lunch hour actually lived.
const LINE =
  "The year you ate lunch alone in the library wasn't your worst year — it was the year you stopped needing their table.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
