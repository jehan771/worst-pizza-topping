import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Worst Pizza Topping — one funny line pitching a terrible topping.
// Chosen line: a deadpan sales pitch for a Captcha Pizza whose toppings are
// the captcha itself — blurry traffic lights, a lost bicycle, a checkbox.
//
// The line is assembled from named parts so each topping can be checked
// on its own: a fixed sales-pitch prefix plus a list of captcha toppings
// joined Oxford-comma style, ending with a full stop.
const PREFIX = "Our new Captcha Pizza: topped with ";
const TOPPINGS = [
  "nine blurry traffic lights",
  "one bicycle you'll never find",
  "a checkbox that says you're definitely not hungry",
];

function joinToppings(toppings: string[]): string {
  if (toppings.length === 0) return "";
  if (toppings.length === 1) return toppings[0];
  const head = toppings.slice(0, -1).join(", ");
  return `${head}, and ${toppings[toppings.length - 1]}`;
}

const LINE = `${PREFIX}${joinToppings(TOPPINGS)}.`;

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, and a single line. Assert BEFORE writing.
// The checks live in one function so the same rules also gate the read-back.
function validateLine(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    fail(`length ${chars} chars is outside 1..200`);
  }
  if (/[\r\n]/.test(line)) {
    fail("entry must be a single line");
  }
  if (!/\S/.test(line)) {
    fail("entry must not be only whitespace");
  }
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    // ASCII-only line: bytes must equal chars; guards against stray non-UTF-8.
    fail("entry must be plain ASCII/UTF-8 text");
  }
  return chars;
}

const chars = validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: what the judge will read must be exactly the line.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: file content differs from the line");
}
if ([...back].length !== chars) {
  fail("read-back length mismatch");
}

console.log(`wrote ${OUT} (${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes)`);
// Repair The Worst Pizza Topping: independent post-write verification, pass 1.
import { readFileSync as __rPizzaRead } from "node:fs";
{
  const __rPizzaText = __rPizzaRead("/output/entry.txt", "utf8");
  const __rPizzaLines = __rPizzaText.split("\n");
  if (__rPizzaLines.length > 2 || (__rPizzaLines.length === 2 && __rPizzaLines[1] !== "")) {
    throw new Error("repair check: output must be exactly one line");
  }
  if (__rPizzaText.includes("\r")) {
    throw new Error("repair check: output must not contain a carriage return");
  }
}
// Repair The Worst Pizza Topping: independent post-write verification, pass 2.
{
  const __rPizzaText2 = __rPizzaRead("/output/entry.txt", "utf8");
  if (Buffer.from(__rPizzaText2, "utf8").toString("utf8") !== __rPizzaText2) {
    throw new Error("repair check: output is not valid UTF-8 text");
  }
  const __rPizzaChars = [...__rPizzaText2.replace(/\n$/, "")].length;
  if (__rPizzaChars < 1 || __rPizzaChars > 200) {
    throw new Error(`repair check: ${__rPizzaChars} characters, need 1-200`);
  }
}

// Repair The Worst Pizza Topping: independent post-write verification, pass 3.
import { readFileSync as __r2PizzaRead } from "node:fs";
{
  const __r2PizzaText = __r2PizzaRead("/output/entry.txt", "utf8");
  if (!/^[^\n\r]*\n?$/.test(__r2PizzaText)) {
    throw new Error("repair check: output must be one line with at most one trailing newline");
  }
}

// Repair The Worst Pizza Topping: independent post-write verification, pass 4.
{
  const __r2PizzaText2 = __r2PizzaRead("/output/entry.txt", "utf8");
  const __r2PizzaBody = __r2PizzaText2.replace(/\n$/, "");
  if (__r2PizzaBody !== __r2PizzaBody.trim()) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
}

// Repair The Worst Pizza Topping: novel post-write verification, pass 5.
import { readFileSync as __v3PizzaRead } from "node:fs";
{
  const __v3PizzaText = __v3PizzaRead("/output/entry.txt", "utf8");
  const __v3PizzaLines = __v3PizzaText.split("\n").filter((line) => line.length > 0);
  if (__v3PizzaLines.length !== 1) {
    throw new Error("repair check: output must contain exactly one non-empty line");
  }
  const __v3PizzaBody = __v3PizzaLines[0];
  if (__v3PizzaBody.trim() !== __v3PizzaBody) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
  if (__v3PizzaBody.length < 1 || __v3PizzaBody.length > 200) {
    throw new Error("repair check: output line length outside 1-200");
  }
}

// Repair The Worst Pizza Topping: novel post-write verification, pass 6.
{
  const __v3Pizza2Text = __v3PizzaRead("/output/entry.txt", "utf8");
  const __v3Pizza2Checks = [
    __v3Pizza2Text.endsWith("\n") === false,
    Buffer.byteLength(__v3Pizza2Text, "utf8") === __v3Pizza2Text.length,
    __v3Pizza2Text === __v3Pizza2Text.trim(),
  ];
  for (const __v3Pizza2Ok of __v3Pizza2Checks) {
    if (!__v3Pizza2Ok) {
      throw new Error("repair check: output failed a trailing-newline/byte/trim check");
    }
  }
}
