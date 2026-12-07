import { mkdirSync, writeFileSync } from "node:fs";

// One line: the Wi-Fi password is a punchline, and it works.
// Forty-one months on time, all because the password nags him.
const ENTRY = `My roommate Tobias made it "RentIsDueThe1st" in 2022. I've paid on time 41 months straight. I hate that it works.`;

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
