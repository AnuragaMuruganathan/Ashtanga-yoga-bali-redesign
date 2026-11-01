// Prints .content-raw outlines in a readable form (audit helper).
const fs = require("fs");
for (const f of process.argv.slice(2)) {
  const j = JSON.parse(fs.readFileSync(".content-raw/" + f + ".json", "utf8"));
  console.log("\n######", j.url, "|", j.title, "|", j.description);
  for (const b of j.blocks) {
    if (b.type === "link") console.log("  [link] " + b.text + " -> " + b.href);
    else if (b.type === "img" || b.type === "bg") console.log("  [" + b.type + "] " + b.src + (b.alt ? " (" + b.alt + ")" : ""));
    else if (b.type === "iframe") console.log("  [iframe] " + b.src);
    else console.log((b.type.startsWith("h") ? "#" + b.type[1] + " " : "") + b.text);
  }
}
