import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const resolve = createRequire(import.meta.url).resolve;
const source = "@fontsource-variable/newsreader";
const font = "newsreader-latin-opsz-italic.woff2";
const upstream = `${source}/files/${font}`;
const stylesheet = `${source}/opsz-italic.css`;
const local = fileURLToPath(new URL("../src/assets/fonts/", import.meta.url));
const css = join(local, "newsreader-italic.css");
const woff = join(local, font);

// The local font and CSS are a matched pair generated from Fontsource 5.3.0.
function verifiedAssets() {
  const files = [
    [resolve(upstream), "5dfcd10d24af8c82927ba57f7983dd997f7b200594c09c35a1b1ed9fc4597506"],
    [resolve(stylesheet), "0eb604620c5315c890877597f1b9ca0e03a90027d98b273845d9feb5d05f30fd"],
    [resolve(`${source}/LICENSE`), "26028ec4e13b650065fa525a09532176f8a668b76ff849ea01c564a7480f91e7"],
    [woff, "55ff23077bfba0b72738b9a7c6a2895f15a8b8ebca4c50980fd6a50e8cc272bc"],
    [css, "29e307336673fa598537336989097c8aaa32e94094d57c1349726775d7620a90"],
  ];
  return files.every(([path, hash]) =>
    existsSync(path) && createHash("sha256").update(readFileSync(path)).digest("hex") === hash
  );
}

// Check the audited italic elements, the possible sources of inherited
// weight, and the canvas font assignments. Changes to unrelated JSX, text
// and layout don't invalidate the review.
const italic = /\b(?:italic|oblique|fontStyle|font-style)\b|<\s*(?:i|em|cite|dfn|var|address)\b/i;
const weight = /\b(?:fontWeight|fontVariationSettings|font-weight|font-variation-settings|font\s*[:=]|ink-link|drop-cap)|<\s*(?:b|strong)\b/i;
const utility = /\bfont-(?:thin|(?:extra|semi)?bold|(?:extra)?light|medium|black|\[)/i;
const relevant = line => italic.test(line) || weight.test(line) || utility.test(line);

function fontRules(path, text) {
  if (path.endsWith(".css")) {
    // Include selectors so moving a weight from a link to a parent also
    // triggers a fresh review. Ignore unrelated declarations.
    const rules = text.split("\n").filter(line => line.includes("@import") || (line.includes("@apply") && relevant(line)));
    for (const [, selector, body] of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const declarations = body.match(/\bfont(?:-weight|-style|-variation-settings)?\s*:[^;]+/gi);
      if (declarations) rules.push(selector.trim(), ...declarations);
    }
    return rules;
  }
  return text.split("\n")
    .filter(line => relevant(line) || line.includes("dangerouslySetInnerHTML"))
    .map(line => line.trim());
}

export function typographyHash() {
  const files = ["index.html"];
  for (const path of readdirSync("src", { recursive: true })) {
    if (/\.(?:css|[jt]sx?)$/.test(path) && !path.endsWith(".d.ts") && path !== join("assets", "fonts", "newsreader-italic.css")) {
      files.push("src/" + path.replaceAll("\\", "/"));
    }
  }
  const hash = createHash("sha256");
  for (const path of ["tailwind.config.js", "postcss.config.js"]) {
    hash.update(readFileSync(path, "utf8").replaceAll("\r\n", "\n"));
  }
  for (const path of files.sort()) {
    const rules = fontRules(path, readFileSync(path, "utf8").replaceAll("\r\n", "\n"));
    if (rules.length) hash.update(JSON.stringify([path, rules]));
  }
  return hash.digest("hex");
}

export function newsreaderItalic() {
  // Refresh only after checking that all rendered Latin italics use weight 400.
  // node --input-type=module -e 'import {typographyHash} from "./scripts/newsreader-italic.mjs"; console.log(typographyHash())'
  const reviewed = "a351f49283d4d1656acc74a4379dce291eb90811c2d064430d4dddfc42dcf08d";
  const pinned = verifiedAssets() && typographyHash() === reviewed;
  return {
    define: { __NEWSREADER_ITALIC_WEIGHT__: JSON.stringify(pinned ? "400" : "200 800") },
    resolve: {
      alias: pinned ? [
        { find: stylesheet, replacement: css },
        { find: /^@fontsource-variable\/newsreader\/files\/newsreader-latin-opsz-italic\.woff2(?=\?|$)/, replacement: woff },
      ] : [],
    },
  };
}
