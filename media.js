export function hydrateMedia() {
  const map = {
    "assets/spaceship-hero.jpg": "assets/rocket.png",
    "assets/aero-light.jpg": "assets/rocket.png",
    "assets/artemis-pad.jpg": "assets/rocket.png",
    "assets/astronix-astro.jpg": "assets/astro.png",
    "assets/nasa-science.jpg": "assets/astro.png",
    "assets/spacewalk-103.jpg": "assets/astronout.png",
    "assets/cansat-board.jpg": "assets/featured.png",
    "assets/orbital-future.jpg": "assets/featured.png",
    "assets/nasa-moon.jpg": "assets/featured.png"
  };

  const fallback = "assets/rocket.png";

  document.querySelectorAll("img[data-src]").forEach((img) => {
    const raw = (img.getAttribute("data-src") || "").trim();
    const target = map[raw] || raw || fallback;

    img.style.background = "#050b16";
    img.src = target;

    img.onerror = () => {
      if (img.dataset.done) return;
      img.dataset.done = "1";
      const alt = img.getAttribute("data-fallback");
      img.src = alt && map[alt] ? map[alt] : fallback;
    };
  });
}