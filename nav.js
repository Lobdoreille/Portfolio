const PAGES = {
  accueil:    { label: "Accueil",      href: "index.html" },
  projets:    { label: "Projets",      href: "projets.html" },
  galerie:    { label: "Galerie",      href: "galerie.html" },
  moi:        { label: "Plus sur moi", href: "plus-sur-moi.html" },
  "2d":       { label: "2D",           href: "2d.html" },
  "3d":       { label: "3D",           href: "3d.html" },
  animations: { label: "Animations",   href: "animations.html" },
};

const NAV_FOR = {
  projets:    ["accueil", "galerie", "moi"],
  projet:     ["accueil", "projets"],
  galerie:    ["accueil", "projets", "moi"],
  moi:        ["accueil", "projets", "galerie"],
  "2d":       ["accueil", "3d", "animations"],
  "3d":       ["accueil", "2d", "animations"],
  animations: ["accueil", "3d", "2d"],
  detail:     ["accueil", "galerie"],
};

const current = document.body.dataset.page;
const links = (NAV_FOR[current] || []).map(
  (key) => `<a class="btn" href="${PAGES[key].href}">${PAGES[key].label}</a>`
);
const slot = document.getElementById("topnav");
if (slot) slot.innerHTML = links.join("");
