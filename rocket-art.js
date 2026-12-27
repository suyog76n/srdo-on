export function attachRealMedia() {
  const hero = document.getElementById("heroMedia");
  if (!hero) return;

  const files = [
    "./hero-rocket.jpg",
    "./hero-rocket.png",
    "./rocket.jpg",
    "./aerolite rocket.png",
    "./images/aero-light.jpg"
  ];

  (async function check() {
    for (const file of files) {
      const ok = await new Promise((res) => {
        const img = new Image();
        img.onload = () => res(true);
        img.onerror = () => res(false);
        img.src = encodeURI(file);
      });
      if (ok) {
        hero.style.backgroundImage =
          `radial-gradient(circle at 64% 68%, var(--beam), transparent 42%),` +
          `linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.55) 100%),` +
          `url("${encodeURI(file)}")`;
        return;
      }
    }
  })();
}