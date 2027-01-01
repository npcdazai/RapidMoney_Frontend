// Pictures each design uses. The originals live in public/campaigns/<design>;
// any of them can be replaced from the admin (Themes > Edit > Theme Pictures).
// Keep the names and keys in step with:
//   RapidMoney_Backend/src/utils/siteThemes.js
//   RapidMoney_Admin/src/pages/themes/siteThemes.js
const PICTURES = {
  newyear: [
    "hat",
    "cluster",
    "balloon",
    "orb-violet",
    "orb-star",
    "orb-mirror",
    "gifts",
    "gift",
    "skyline",
  ],
  "newyear-gold": [
    "numerals",
    "bauble-green",
    "bauble-gold",
    "star",
    "logo",
    "garland",
    "gifts",
    "clock",
    "gift",
    "skyline",
  ],
  sankranti: [
    "kite",
    "kite-green",
    "kite-saffron",
    "logo",
    "toran",
    "tilgul",
    "spool",
    "spool-roll",
    "skyline",
  ],
  republic: [
    "gate",
    "jets",
    "silk",
    "jet",
    "trail",
    "logo",
    "drape",
    "marigold",
    "drum",
    "bugle",
    "skyline",
  ],
};

/** { picture: url } for a design, using the admin's replacements where set. */
export const resolveAssets = (themeName, replacements) =>
  Object.fromEntries(
    (PICTURES[themeName] || []).map((key) => [
      key,
      replacements?.[key]?.url || `/campaigns/${themeName}/${key}.webp`,
    ])
  );

/** The same pictures as CSS variables (--asset-balloon ...) for stylesheets. */
export const assetCss = (assets) => {
  const safe = (url) => url.replace(/["'\\<>\s]/g, encodeURIComponent);
  const vars = Object.entries(assets).map(
    ([key, url]) => `--asset-${key}: url("${safe(url)}");`
  );
  return vars.length ? `:root { ${vars.join(" ")} }` : "";
};
