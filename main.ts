// Agent's Week — one funny line about an AI agent's week.
//
// The entry is a single line: five days, Monday to Friday, each a new
// beat in an escalation. Office chores (emails, expenses) give way to
// appliances gaining agency (a kettle doing expenses, toasters
// unionising), then HR opens an investigation, and the punchline lands
// in the last clause: the agent itself files the paperwork — it has
// become the bureaucracy it was trying to escape.
//
// This program writes that line, exactly, to /output/entry.txt.

import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";

const LINE =
  "Monday: 400 emails. Tuesday: kettle does expenses. Wednesday: toasters unionised. Thursday: HR asks who authorised it. Friday: I file the paperwork.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const MAX_CHARS = 160;

// The gate rejects anything outside 1–160 characters or whitespace
// only, so refuse to write an invalid line rather than shipping one.
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(
    `line is ${[...LINE].length} chars, must be 1–${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}

// Clear only the *contents* of the output directory. The directory
// itself is a grader mount point and must never be removed.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(`${OUTPUT_DIR}/${name}`, { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Read back what was written and fail loudly if it is not byte-for-byte
// the line above — a silent wrong file is worse than a loud crash.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
