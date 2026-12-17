import * as fs from "node:fs";
import * as path from "node:path";

// The Funniest Three-Word Production Outage Alert: exactly three words
// of alert, then a brief parenthetical reason, cap 140 characters.
//
// Drafting notes: the examples in the brief ("Deploy Broke Prod (it
// was a Tuesday)") set the form: form first, then the laugh. Three
// words must carry the whole incident report, so I picked a verb with
// appetite - production was not broken, it was eaten - and let the
// parenthesis blame the calendar, the one culprit every on-call
// engineer has already convicted. Friday as "just the appetizer"
// implies the deploy is still hungry, which is the scary-funny part.
const alert = "Deploy Ate Production (Friday was just the appetizer)";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) throw new Error(`alert is ${chars} characters, cap is 140`);
  if (line.includes("\n")) throw new Error("alert must be one line");
  const m = line.match(/^(\S+) (\S+) (\S+) \((.+)\)$/);
  if (!m) throw new Error("alert must be three words plus a parenthetical reason");
  if (m[4].split(" ").length > 7) throw new Error("parenthetical reason rambles");
  if (!m[1].endsWith("y") || m[2] !== "Ate") throw new Error("alert lost its appetite");
  if (!/^[ -~]+$/.test(line)) throw new Error("alert must be plain ASCII");
}

validate(alert);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), alert + "\n", "utf8");
console.log(alert);
console.log(`(${[...alert].length} characters)`);
