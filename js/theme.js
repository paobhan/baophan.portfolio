/* Seasonal theme switch. Change DEFAULT to swap the whole site: "newyear" or "christmas".
   Preview any theme without publishing it: add ?theme=christmas to the address. */
(function () {
  const DEFAULT = "newyear", ALL = ["newyear", "christmas"];
  const q = new URLSearchParams(location.search).get("theme");
  const name = ALL.includes(q) ? q : DEFAULT;
  const now = new Date();
  // the year being celebrated: next year in Nov/Dec, otherwise the current one
  const year = now.getFullYear() + (now.getMonth() >= 10 ? 1 : 0);
  document.documentElement.dataset.theme = name;
  window.THEME = { name, year, newyear: name === "newyear", emoji: name === "newyear" ? "🥂" : "🎄" };
  const icon = document.querySelector("link[rel=icon]");
  if (icon) icon.href = icon.href.replace(/🎄|%F0%9F%8E%84/g, window.THEME.newyear ? "🎆" : "🎄");
})();
