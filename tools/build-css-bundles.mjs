import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const assets = path.join(root, "assets");
const assetVersion = "20261204c";
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const sources = {
  styles: "styles.css",
  motion: "motion.css",
  v2: "v2.css",
  home: "home-2026.css",
  inner: "inner-2026.css",
  features: "features-2026.css",
  arabic: "arabic-2026.css",
  forge: "forge-2026.css",
};

const variants = {
  "site-base-en-20261202.css": ["styles", "motion", "v2", "home", "inner", "forge"],
  "site-tools-en-20261202.css": ["styles", "motion", "v2", "home", "inner", "features", "forge"],
  "site-home-en-20261202.css": ["styles", "motion", "v2", "home", "features", "forge"],
  "site-all-ar-20261204.css": ["styles", "motion", "v2", "home", "inner", "features", "arabic", "forge"],
};

const pages = {
  "site-base-en-20261202.css": [
    "about.html",
    "butt-weld-fittings.html",
    "case.html",
    "contact.html",
    "custom-fabrication.html",
    "flanges.html",
    "forged-fittings.html",
    "insights.html",
    "pipe-caps.html",
    "products.html",
    "quality.html",
    "steel-pipes.html",
  ],
  "site-tools-en-20261202.css": [
    "export-process.html",
    "material-certificate.html",
    "quote-builder.html",
    "saudi-pipe-supplier.html",
    "uae-pipe-supplier.html",
  ],
  "site-home-en-20261202.css": ["index.html"],
  "site-all-ar-20261204.css": [
    "ar/about.html",
    "ar/butt-weld-fittings.html",
    "ar/case.html",
    "ar/contact.html",
    "ar/custom-fabrication.html",
    "ar/export-process.html",
    "ar/flanges.html",
    "ar/forged-fittings.html",
    "ar/index.html",
    "ar/insights.html",
    "ar/material-certificate.html",
    "ar/pipe-caps.html",
    "ar/products.html",
    "ar/quality.html",
    "ar/quote-builder.html",
    "ar/saudi-pipe-supplier.html",
    "ar/steel-pipes.html",
    "ar/uae-pipe-supplier.html",
  ],
};

for (const [bundle, keys] of Object.entries(variants)) {
  const css = [
    `/* Generated bundle ${bundle}. Edit the source files, then rerun tools/build-css-bundles.mjs. */`,
    ...keys.map((key) => fs.readFileSync(path.join(assets, sources[key]), "utf8").trimEnd()),
  ].join("\n\n");
  fs.writeFileSync(path.join(assets, bundle), `${css}\n`, "utf8");
}

for (const [bundle, bundlePages] of Object.entries(pages)) {
  for (const page of bundlePages) {
    const file = path.join(root, page);
    let html = fs.readFileSync(file, "utf8");
    const assetPrefix = page.startsWith("ar/") ? "../assets/" : "assets/";
    const bundleLink = `<link rel="stylesheet" href="${assetPrefix}${bundle}?v=${assetVersion}">`;
    if (!html.includes(bundleLink)) {
      const currentBundle = html.match(new RegExp(
        `<link rel="stylesheet" href="${escapeRegExp(`${assetPrefix}${bundle}`)}(?:\\?v=[^"]*)?">`
      ));
      if (currentBundle) {
        html = html.replace(currentBundle[0], bundleLink);
      } else {
        const block = html.match(/(?:<link rel="stylesheet" href="(?:\.\.\/)?assets\/[^"]+">\r?\n){4,8}/);
        if (!block) throw new Error(`Stylesheet block not found in ${page}`);
        html = html.replace(block[0], `${bundleLink}\n`);
      }
    }

    html = html.replace(/<link rel="stylesheet" href="(?:\.\.\/)?assets\/[^"]+">\r?\n?/g, (line) => (
      line.trim() === bundleLink ? line : ""
    ));
    fs.writeFileSync(file, html, "utf8");
  }
}

console.log(`Built ${Object.keys(variants).length} CSS bundles.`);
