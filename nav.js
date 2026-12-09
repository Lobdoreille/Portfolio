const PAGES = {
  accueil:    { label: "Accueil",     href: "index.html" },
  projets:    { label: "Projets",     href: "projets.html" },
  galerie:    { label: "Galerie",     href: "galerie.html" },
  moi:        { label: "Plus sur moi", href: "plus-sur-moi.html" },
  dessins:    { label: "Dessins",     href: "dessins.html" },
  assets:     { label: "Assets",      href: "assets.html" },
  animations: { label: "Animations",  href: "animations.html" },
};

const NAV_FOR = {
  projets:    ["accueil", "galerie", "moi"],
  projet:     ["accueil", "projets"],
  galerie:    ["accueil", "projets", "moi"],
  moi:        ["accueil", "projets", "galerie"],
  dessins:    ["accueil", "galerie", "assets", "animations"],
  assets:     ["accueil", "galerie", "dessins", "animations"],
  animations: ["accueil", "galerie", "dessins", "assets"],
};

const current = document.body.dataset.page;
const links = (NAV_FOR[current] || []).map(
  (key) => `<a class="btn" href="${PAGES[key].href}">${PAGES[key].label}</a>`
);
const slot = document.getElementById("topnav");
if (slot) slot.innerHTML = links.join("");
