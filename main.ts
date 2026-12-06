// cat-name — "Your Cat's Name and Why It's Called That: One Line".
// One line of plain text: the cat's name plus the real reason behind it.
// Router sits on the wifi router all day, and the internet only works when
// he allows it. Short, honest, one stroke that paints this specific cat.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const NAME = "Router";
const REASON =
  "he sits on the wifi router all day, and the internet only works when he allows it.";

function buildLine(name: string, reason: string): string {
  return `${name} — ${reason}`;
}

function validate(line: string, name: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line is ${line.length} chars, gate is 1-280`);
  }
  if (line.trim().length === 0) throw new Error("line is blank");
  if (line.split("\n").length !== 1) throw new Error("must be one line");
  if (!line.includes("—")) throw new Error("name and reason need a separator");
  if (!line.startsWith(name)) throw new Error("the line must start with the cat's name");
}

const line = buildLine(NAME, REASON);
validate(line, NAME);
if (!existsSync("/output")) mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
console.log(`entry.txt: ${line.length} chars`);
